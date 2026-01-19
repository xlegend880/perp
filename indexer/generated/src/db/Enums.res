module ContractType = {
  @genType
  type t = 
    | @as("Exchange") Exchange

  let name = "CONTRACT_TYPE"
  let variants = [
    Exchange,
  ]
  let config = Internal.makeEnumConfig(~name, ~variants)
}

module EntityType = {
  @genType
  type t = 
    | @as("Candle") Candle
    | @as("LatestCandle") LatestCandle
    | @as("MarginEvent") MarginEvent
    | @as("Order") Order
    | @as("Position") Position
    | @as("Trade") Trade
    | @as("dynamic_contract_registry") DynamicContractRegistry

  let name = "ENTITY_TYPE"
  let variants = [
    Candle,
    LatestCandle,
    MarginEvent,
    Order,
    Position,
    Trade,
    DynamicContractRegistry,
  ]
  let config = Internal.makeEnumConfig(~name, ~variants)
}

let allEnums = ([
  ContractType.config->Internal.fromGenericEnumConfig,
  EntityType.config->Internal.fromGenericEnumConfig,
])
