  @genType
module Exchange = {
  module TradeExecuted = Types.MakeRegister(Types.Exchange.TradeExecuted)
  module PositionUpdated = Types.MakeRegister(Types.Exchange.PositionUpdated)
  module MarginDeposited = Types.MakeRegister(Types.Exchange.MarginDeposited)
  module MarginWithdrawn = Types.MakeRegister(Types.Exchange.MarginWithdrawn)
  module OrderPlaced = Types.MakeRegister(Types.Exchange.OrderPlaced)
  module OrderRemoved = Types.MakeRegister(Types.Exchange.OrderRemoved)
}

@genType /** Register a Block Handler. It'll be called for every block by default. */
let onBlock: (
  Envio.onBlockOptions<Types.chain>,
  Envio.onBlockArgs<Types.handlerContext> => promise<unit>,
) => unit = (
  EventRegister.onBlock: (unknown, Internal.onBlockArgs => promise<unit>) => unit
)->Utils.magic
