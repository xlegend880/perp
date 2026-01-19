/* TypeScript file generated from TestHelpers.res by genType. */

/* eslint-disable */
/* tslint:disable */

const TestHelpersJS = require('./TestHelpers.res.js');

import type {Exchange_MarginDeposited_event as Types_Exchange_MarginDeposited_event} from './Types.gen';

import type {Exchange_MarginWithdrawn_event as Types_Exchange_MarginWithdrawn_event} from './Types.gen';

import type {Exchange_OrderPlaced_event as Types_Exchange_OrderPlaced_event} from './Types.gen';

import type {Exchange_OrderRemoved_event as Types_Exchange_OrderRemoved_event} from './Types.gen';

import type {Exchange_PositionUpdated_event as Types_Exchange_PositionUpdated_event} from './Types.gen';

import type {Exchange_TradeExecuted_event as Types_Exchange_TradeExecuted_event} from './Types.gen';

import type {t as Address_t} from 'envio/src/Address.gen';

import type {t as TestHelpers_MockDb_t} from './TestHelpers_MockDb.gen';

/** The arguements that get passed to a "processEvent" helper function */
export type EventFunctions_eventProcessorArgs<event> = {
  readonly event: event; 
  readonly mockDb: TestHelpers_MockDb_t; 
  readonly chainId?: number
};

export type EventFunctions_eventProcessor<event> = (_1:EventFunctions_eventProcessorArgs<event>) => Promise<TestHelpers_MockDb_t>;

export type EventFunctions_MockBlock_t = {
  readonly hash?: string; 
  readonly number?: number; 
  readonly timestamp?: number
};

export type EventFunctions_MockTransaction_t = { readonly hash?: string };

export type EventFunctions_mockEventData = {
  readonly chainId?: number; 
  readonly srcAddress?: Address_t; 
  readonly logIndex?: number; 
  readonly block?: EventFunctions_MockBlock_t; 
  readonly transaction?: EventFunctions_MockTransaction_t
};

export type Exchange_TradeExecuted_createMockArgs = {
  readonly buyOrderId?: bigint; 
  readonly sellOrderId?: bigint; 
  readonly price?: bigint; 
  readonly amount?: bigint; 
  readonly buyer?: Address_t; 
  readonly seller?: Address_t; 
  readonly mockEventData?: EventFunctions_mockEventData
};

export type Exchange_PositionUpdated_createMockArgs = {
  readonly trader?: Address_t; 
  readonly size?: bigint; 
  readonly entryPrice?: bigint; 
  readonly mockEventData?: EventFunctions_mockEventData
};

export type Exchange_MarginDeposited_createMockArgs = {
  readonly trader?: Address_t; 
  readonly amount?: bigint; 
  readonly mockEventData?: EventFunctions_mockEventData
};

export type Exchange_MarginWithdrawn_createMockArgs = {
  readonly trader?: Address_t; 
  readonly amount?: bigint; 
  readonly mockEventData?: EventFunctions_mockEventData
};

export type Exchange_OrderPlaced_createMockArgs = {
  readonly id?: bigint; 
  readonly trader?: Address_t; 
  readonly isBuy?: boolean; 
  readonly price?: bigint; 
  readonly amount?: bigint; 
  readonly mockEventData?: EventFunctions_mockEventData
};

export type Exchange_OrderRemoved_createMockArgs = { readonly id?: bigint; readonly mockEventData?: EventFunctions_mockEventData };

export const MockDb_createMockDb: () => TestHelpers_MockDb_t = TestHelpersJS.MockDb.createMockDb as any;

export const Addresses_mockAddresses: Address_t[] = TestHelpersJS.Addresses.mockAddresses as any;

export const Addresses_defaultAddress: Address_t = TestHelpersJS.Addresses.defaultAddress as any;

export const Exchange_TradeExecuted_processEvent: EventFunctions_eventProcessor<Types_Exchange_TradeExecuted_event> = TestHelpersJS.Exchange.TradeExecuted.processEvent as any;

export const Exchange_TradeExecuted_createMockEvent: (args:Exchange_TradeExecuted_createMockArgs) => Types_Exchange_TradeExecuted_event = TestHelpersJS.Exchange.TradeExecuted.createMockEvent as any;

export const Exchange_PositionUpdated_processEvent: EventFunctions_eventProcessor<Types_Exchange_PositionUpdated_event> = TestHelpersJS.Exchange.PositionUpdated.processEvent as any;

export const Exchange_PositionUpdated_createMockEvent: (args:Exchange_PositionUpdated_createMockArgs) => Types_Exchange_PositionUpdated_event = TestHelpersJS.Exchange.PositionUpdated.createMockEvent as any;

export const Exchange_MarginDeposited_processEvent: EventFunctions_eventProcessor<Types_Exchange_MarginDeposited_event> = TestHelpersJS.Exchange.MarginDeposited.processEvent as any;

export const Exchange_MarginDeposited_createMockEvent: (args:Exchange_MarginDeposited_createMockArgs) => Types_Exchange_MarginDeposited_event = TestHelpersJS.Exchange.MarginDeposited.createMockEvent as any;

export const Exchange_MarginWithdrawn_processEvent: EventFunctions_eventProcessor<Types_Exchange_MarginWithdrawn_event> = TestHelpersJS.Exchange.MarginWithdrawn.processEvent as any;

export const Exchange_MarginWithdrawn_createMockEvent: (args:Exchange_MarginWithdrawn_createMockArgs) => Types_Exchange_MarginWithdrawn_event = TestHelpersJS.Exchange.MarginWithdrawn.createMockEvent as any;

export const Exchange_OrderPlaced_processEvent: EventFunctions_eventProcessor<Types_Exchange_OrderPlaced_event> = TestHelpersJS.Exchange.OrderPlaced.processEvent as any;

export const Exchange_OrderPlaced_createMockEvent: (args:Exchange_OrderPlaced_createMockArgs) => Types_Exchange_OrderPlaced_event = TestHelpersJS.Exchange.OrderPlaced.createMockEvent as any;

export const Exchange_OrderRemoved_processEvent: EventFunctions_eventProcessor<Types_Exchange_OrderRemoved_event> = TestHelpersJS.Exchange.OrderRemoved.processEvent as any;

export const Exchange_OrderRemoved_createMockEvent: (args:Exchange_OrderRemoved_createMockArgs) => Types_Exchange_OrderRemoved_event = TestHelpersJS.Exchange.OrderRemoved.createMockEvent as any;

export const Addresses: { mockAddresses: Address_t[]; defaultAddress: Address_t } = TestHelpersJS.Addresses as any;

export const Exchange: {
  TradeExecuted: {
    processEvent: EventFunctions_eventProcessor<Types_Exchange_TradeExecuted_event>; 
    createMockEvent: (args:Exchange_TradeExecuted_createMockArgs) => Types_Exchange_TradeExecuted_event
  }; 
  MarginDeposited: {
    processEvent: EventFunctions_eventProcessor<Types_Exchange_MarginDeposited_event>; 
    createMockEvent: (args:Exchange_MarginDeposited_createMockArgs) => Types_Exchange_MarginDeposited_event
  }; 
  OrderPlaced: {
    processEvent: EventFunctions_eventProcessor<Types_Exchange_OrderPlaced_event>; 
    createMockEvent: (args:Exchange_OrderPlaced_createMockArgs) => Types_Exchange_OrderPlaced_event
  }; 
  MarginWithdrawn: {
    processEvent: EventFunctions_eventProcessor<Types_Exchange_MarginWithdrawn_event>; 
    createMockEvent: (args:Exchange_MarginWithdrawn_createMockArgs) => Types_Exchange_MarginWithdrawn_event
  }; 
  PositionUpdated: {
    processEvent: EventFunctions_eventProcessor<Types_Exchange_PositionUpdated_event>; 
    createMockEvent: (args:Exchange_PositionUpdated_createMockArgs) => Types_Exchange_PositionUpdated_event
  }; 
  OrderRemoved: {
    processEvent: EventFunctions_eventProcessor<Types_Exchange_OrderRemoved_event>; 
    createMockEvent: (args:Exchange_OrderRemoved_createMockArgs) => Types_Exchange_OrderRemoved_event
  }
} = TestHelpersJS.Exchange as any;

export const MockDb: { createMockDb: () => TestHelpers_MockDb_t } = TestHelpersJS.MockDb as any;
