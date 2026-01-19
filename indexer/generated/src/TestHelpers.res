/***** TAKE NOTE ******
This is a hack to get genType to work!

In order for genType to produce recursive types, it needs to be at the 
root module of a file. If it's defined in a nested module it does not 
work. So all the MockDb types and internal functions are defined in TestHelpers_MockDb
and only public functions are recreated and exported from this module.

the following module:
```rescript
module MyModule = {
  @genType
  type rec a = {fieldB: b}
  @genType and b = {fieldA: a}
}
```

produces the following in ts:
```ts
// tslint:disable-next-line:interface-over-type-literal
export type MyModule_a = { readonly fieldB: b };

// tslint:disable-next-line:interface-over-type-literal
export type MyModule_b = { readonly fieldA: MyModule_a };
```

fieldB references type b which doesn't exist because it's defined
as MyModule_b
*/

module MockDb = {
  @genType
  let createMockDb = TestHelpers_MockDb.createMockDb
}

@genType
module Addresses = {
  include TestHelpers_MockAddresses
}

module EventFunctions = {
  //Note these are made into a record to make operate in the same way
  //for Res, JS and TS.

  /**
  The arguements that get passed to a "processEvent" helper function
  */
  @genType
  type eventProcessorArgs<'event> = {
    event: 'event,
    mockDb: TestHelpers_MockDb.t,
    @deprecated("Set the chainId for the event instead")
    chainId?: int,
  }

  @genType
  type eventProcessor<'event> = eventProcessorArgs<'event> => promise<TestHelpers_MockDb.t>

  /**
  A function composer to help create individual processEvent functions
  */
  let makeEventProcessor = (~register) => args => {
    let {event, mockDb, ?chainId} =
      args->(Utils.magic: eventProcessorArgs<'event> => eventProcessorArgs<Internal.event>)

    // Have the line here, just in case the function is called with
    // a manually created event. We don't want to break the existing tests here.
    let _ =
      TestHelpers_MockDb.mockEventRegisters->Utils.WeakMap.set(event, register)
    TestHelpers_MockDb.makeProcessEvents(mockDb, ~chainId=?chainId)([event->(Utils.magic: Internal.event => Types.eventLog<unknown>)])
  }

  module MockBlock = {
    @genType
    type t = {
      hash?: string,
      number?: int,
      timestamp?: int,
    }

    let toBlock = (_mock: t) => {
      hash: _mock.hash->Belt.Option.getWithDefault("foo"),
      number: _mock.number->Belt.Option.getWithDefault(0),
      timestamp: _mock.timestamp->Belt.Option.getWithDefault(0),
    }->(Utils.magic: Types.AggregatedBlock.t => Internal.eventBlock)
  }

  module MockTransaction = {
    @genType
    type t = {
      hash?: string,
    }

    let toTransaction = (_mock: t) => {
      hash: _mock.hash->Belt.Option.getWithDefault("foo"),
    }->(Utils.magic: Types.AggregatedTransaction.t => Internal.eventTransaction)
  }

  @genType
  type mockEventData = {
    chainId?: int,
    srcAddress?: Address.t,
    logIndex?: int,
    block?: MockBlock.t,
    transaction?: MockTransaction.t,
  }

  /**
  Applies optional paramters with defaults for all common eventLog field
  */
  let makeEventMocker = (
    ~params: Internal.eventParams,
    ~mockEventData: option<mockEventData>,
    ~register: unit => Internal.eventConfig,
  ): Internal.event => {
    let {?block, ?transaction, ?srcAddress, ?chainId, ?logIndex} =
      mockEventData->Belt.Option.getWithDefault({})
    let block = block->Belt.Option.getWithDefault({})->MockBlock.toBlock
    let transaction = transaction->Belt.Option.getWithDefault({})->MockTransaction.toTransaction
    let event: Internal.event = {
      params,
      transaction,
      chainId: switch chainId {
      | Some(chainId) => chainId
      | None =>
        switch Generated.configWithoutRegistrations.defaultChain {
        | Some(chainConfig) => chainConfig.id
        | None =>
          Js.Exn.raiseError(
            "No default chain Id found, please add at least 1 chain to your config.yaml",
          )
        }
      },
      block,
      srcAddress: srcAddress->Belt.Option.getWithDefault(Addresses.defaultAddress),
      logIndex: logIndex->Belt.Option.getWithDefault(0),
    }
    // Since currently it's not possible to figure out the event config from the event
    // we store a reference to the register function by event in a weak map
    let _ = TestHelpers_MockDb.mockEventRegisters->Utils.WeakMap.set(event, register)
    event
  }
}


module Exchange = {
  module TradeExecuted = {
    @genType
    let processEvent: EventFunctions.eventProcessor<Types.Exchange.TradeExecuted.event> = EventFunctions.makeEventProcessor(
      ~register=(Types.Exchange.TradeExecuted.register :> unit => Internal.eventConfig),
    )

    @genType
    type createMockArgs = {
      @as("buyOrderId")
      buyOrderId?: bigint,
      @as("sellOrderId")
      sellOrderId?: bigint,
      @as("price")
      price?: bigint,
      @as("amount")
      amount?: bigint,
      @as("buyer")
      buyer?: Address.t,
      @as("seller")
      seller?: Address.t,
      mockEventData?: EventFunctions.mockEventData,
    }

    @genType
    let createMockEvent = args => {
      let {
        ?buyOrderId,
        ?sellOrderId,
        ?price,
        ?amount,
        ?buyer,
        ?seller,
        ?mockEventData,
      } = args

      let params = 
      {
       buyOrderId: buyOrderId->Belt.Option.getWithDefault(0n),
       sellOrderId: sellOrderId->Belt.Option.getWithDefault(0n),
       price: price->Belt.Option.getWithDefault(0n),
       amount: amount->Belt.Option.getWithDefault(0n),
       buyer: buyer->Belt.Option.getWithDefault(TestHelpers_MockAddresses.defaultAddress),
       seller: seller->Belt.Option.getWithDefault(TestHelpers_MockAddresses.defaultAddress),
      }
->(Utils.magic: Types.Exchange.TradeExecuted.eventArgs => Internal.eventParams)

      EventFunctions.makeEventMocker(
        ~params,
        ~mockEventData,
        ~register=(Types.Exchange.TradeExecuted.register :> unit => Internal.eventConfig),
      )->(Utils.magic: Internal.event => Types.Exchange.TradeExecuted.event)
    }
  }

  module PositionUpdated = {
    @genType
    let processEvent: EventFunctions.eventProcessor<Types.Exchange.PositionUpdated.event> = EventFunctions.makeEventProcessor(
      ~register=(Types.Exchange.PositionUpdated.register :> unit => Internal.eventConfig),
    )

    @genType
    type createMockArgs = {
      @as("trader")
      trader?: Address.t,
      @as("size")
      size?: bigint,
      @as("entryPrice")
      entryPrice?: bigint,
      mockEventData?: EventFunctions.mockEventData,
    }

    @genType
    let createMockEvent = args => {
      let {
        ?trader,
        ?size,
        ?entryPrice,
        ?mockEventData,
      } = args

      let params = 
      {
       trader: trader->Belt.Option.getWithDefault(TestHelpers_MockAddresses.defaultAddress),
       size: size->Belt.Option.getWithDefault(0n),
       entryPrice: entryPrice->Belt.Option.getWithDefault(0n),
      }
->(Utils.magic: Types.Exchange.PositionUpdated.eventArgs => Internal.eventParams)

      EventFunctions.makeEventMocker(
        ~params,
        ~mockEventData,
        ~register=(Types.Exchange.PositionUpdated.register :> unit => Internal.eventConfig),
      )->(Utils.magic: Internal.event => Types.Exchange.PositionUpdated.event)
    }
  }

  module MarginDeposited = {
    @genType
    let processEvent: EventFunctions.eventProcessor<Types.Exchange.MarginDeposited.event> = EventFunctions.makeEventProcessor(
      ~register=(Types.Exchange.MarginDeposited.register :> unit => Internal.eventConfig),
    )

    @genType
    type createMockArgs = {
      @as("trader")
      trader?: Address.t,
      @as("amount")
      amount?: bigint,
      mockEventData?: EventFunctions.mockEventData,
    }

    @genType
    let createMockEvent = args => {
      let {
        ?trader,
        ?amount,
        ?mockEventData,
      } = args

      let params = 
      {
       trader: trader->Belt.Option.getWithDefault(TestHelpers_MockAddresses.defaultAddress),
       amount: amount->Belt.Option.getWithDefault(0n),
      }
->(Utils.magic: Types.Exchange.MarginDeposited.eventArgs => Internal.eventParams)

      EventFunctions.makeEventMocker(
        ~params,
        ~mockEventData,
        ~register=(Types.Exchange.MarginDeposited.register :> unit => Internal.eventConfig),
      )->(Utils.magic: Internal.event => Types.Exchange.MarginDeposited.event)
    }
  }

  module MarginWithdrawn = {
    @genType
    let processEvent: EventFunctions.eventProcessor<Types.Exchange.MarginWithdrawn.event> = EventFunctions.makeEventProcessor(
      ~register=(Types.Exchange.MarginWithdrawn.register :> unit => Internal.eventConfig),
    )

    @genType
    type createMockArgs = {
      @as("trader")
      trader?: Address.t,
      @as("amount")
      amount?: bigint,
      mockEventData?: EventFunctions.mockEventData,
    }

    @genType
    let createMockEvent = args => {
      let {
        ?trader,
        ?amount,
        ?mockEventData,
      } = args

      let params = 
      {
       trader: trader->Belt.Option.getWithDefault(TestHelpers_MockAddresses.defaultAddress),
       amount: amount->Belt.Option.getWithDefault(0n),
      }
->(Utils.magic: Types.Exchange.MarginWithdrawn.eventArgs => Internal.eventParams)

      EventFunctions.makeEventMocker(
        ~params,
        ~mockEventData,
        ~register=(Types.Exchange.MarginWithdrawn.register :> unit => Internal.eventConfig),
      )->(Utils.magic: Internal.event => Types.Exchange.MarginWithdrawn.event)
    }
  }

  module OrderPlaced = {
    @genType
    let processEvent: EventFunctions.eventProcessor<Types.Exchange.OrderPlaced.event> = EventFunctions.makeEventProcessor(
      ~register=(Types.Exchange.OrderPlaced.register :> unit => Internal.eventConfig),
    )

    @genType
    type createMockArgs = {
      @as("id")
      id?: bigint,
      @as("trader")
      trader?: Address.t,
      @as("isBuy")
      isBuy?: bool,
      @as("price")
      price?: bigint,
      @as("amount")
      amount?: bigint,
      mockEventData?: EventFunctions.mockEventData,
    }

    @genType
    let createMockEvent = args => {
      let {
        ?id,
        ?trader,
        ?isBuy,
        ?price,
        ?amount,
        ?mockEventData,
      } = args

      let params = 
      {
       id: id->Belt.Option.getWithDefault(0n),
       trader: trader->Belt.Option.getWithDefault(TestHelpers_MockAddresses.defaultAddress),
       isBuy: isBuy->Belt.Option.getWithDefault(false),
       price: price->Belt.Option.getWithDefault(0n),
       amount: amount->Belt.Option.getWithDefault(0n),
      }
->(Utils.magic: Types.Exchange.OrderPlaced.eventArgs => Internal.eventParams)

      EventFunctions.makeEventMocker(
        ~params,
        ~mockEventData,
        ~register=(Types.Exchange.OrderPlaced.register :> unit => Internal.eventConfig),
      )->(Utils.magic: Internal.event => Types.Exchange.OrderPlaced.event)
    }
  }

  module OrderRemoved = {
    @genType
    let processEvent: EventFunctions.eventProcessor<Types.Exchange.OrderRemoved.event> = EventFunctions.makeEventProcessor(
      ~register=(Types.Exchange.OrderRemoved.register :> unit => Internal.eventConfig),
    )

    @genType
    type createMockArgs = {
      @as("id")
      id?: bigint,
      mockEventData?: EventFunctions.mockEventData,
    }

    @genType
    let createMockEvent = args => {
      let {
        ?id,
        ?mockEventData,
      } = args

      let params = 
      {
       id: id->Belt.Option.getWithDefault(0n),
      }
->(Utils.magic: Types.Exchange.OrderRemoved.eventArgs => Internal.eventParams)

      EventFunctions.makeEventMocker(
        ~params,
        ~mockEventData,
        ~register=(Types.Exchange.OrderRemoved.register :> unit => Internal.eventConfig),
      )->(Utils.magic: Internal.event => Types.Exchange.OrderRemoved.event)
    }
  }

}

