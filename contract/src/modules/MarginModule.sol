// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {SignedMath} from "@openzeppelin/contracts/utils/math/SignedMath.sol";
import "./LiquidationModule.sol";

/// @notice Margin accounting (deposit/withdraw) plus margin checks.
/// @dev Day 1: 保证金模块
abstract contract MarginModule is LiquidationModule {

    /// @notice 存入保证金
    function deposit() external payable virtual nonReentrant {
        // TODO: 请实现此函数
        // 步骤:
        accounts[msg.sender].margin += msg.value;
    emit MarginDeposited(msg.sender, msg.value);
        // 1. 增加用户的 margin
        // 2. 触发 MarginDeposited 事件
    }

    /// @notice 提取保证金
    /// @param amount 提取金额
    function withdraw(uint256 amount) external virtual nonReentrant {
        require(amount > 0, "amount=0");
    _applyFunding(msg.sender);
    require(accounts[msg.sender].margin >= amount, "not enough margin");
    accounts[msg.sender].margin -= amount;
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok, "withdraw failed");

    emit MarginWithdrawn(msg.sender, amount);
        // 步骤:
        // 1. 检查 amount > 0
        // 2. 应用资金费 _applyFunding
        // 3. 检查 margin >= amount
        // 4. 检查提现后仍满足维持保证金 _ensureWithdrawKeepsMaintenance
        // 5. 减少 margin
        // 6. 转账给用户
        // 7. 触发 MarginWithdrawn 事件
    }
    function _calculatePositionMargin(int256 size) internal view returns (uint256) {
    if (size == 0 || markPrice == 0) return 0;
    uint256 absSize = SignedMath.abs(size);
    uint256 notional = (absSize * markPrice) / 1e18;
    return (notional * initialMarginBps) / 10_000;
}

    function _calculateWorstCaseMargin(address trader) internal view returns (uint256) {
        Position memory pos = accounts[trader].position;

        // 1. Calculate margin needed for Open Orders (based on Order Price)
        // 使用委托价 (User Price) 而非标记价来计算挂单占用的保证金
        uint256 buyOrderMargin = 0;
        uint256 id = bestBuyId;
        while (id != 0) {
            if (orders[id].trader == trader) {
                 uint256 orderVal = (orders[id].price * orders[id].amount) / 1e18;
                 buyOrderMargin += (orderVal * initialMarginBps) / 10_000;
            }
            id = orders[id].next;
        }

        uint256 sellOrderMargin = 0;
        id = bestSellId;
        while (id != 0) {
            if (orders[id].trader == trader) {
                 uint256 orderVal = (orders[id].price * orders[id].amount) / 1e18;
                 sellOrderMargin += (orderVal * initialMarginBps) / 10_000;
            }
            id = orders[id].next;
        }

        // 2. Calculate margin needed for Current Position (based on Mark Price)
        uint256 positionMargin = _calculatePositionMargin(pos.size);

        // 3. Total Required = Position Margin + Max(BuyOrdersMargin, SellOrdersMargin)
        return positionMargin + (buyOrderMargin > sellOrderMargin ? buyOrderMargin : sellOrderMargin);
    }

    function _checkWorstCaseMargin(address trader) internal view {
        uint256 required = _calculateWorstCaseMargin(trader);
        Position memory p = accounts[trader].position;

        int256 marginBalance =
            int256(accounts[trader].margin) + _unrealizedPnl(p);

        require(marginBalance >= int256(required), "insufficient margin");
    }
}
    /// @notice 计算持仓所需保证金
    