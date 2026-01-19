/* TypeScript file generated from Types.res by genType. */

/* eslint-disable */
/* tslint:disable */

import type {Candle_t as Entities_Candle_t} from '../src/db/Entities.gen';

import type {HandlerContext as $$handlerContext} from './Types.ts';

import type {HandlerWithOptions as $$fnWithEventConfig} from './bindings/OpaqueTypes.ts';

import type {LatestCandle_t as Entities_LatestCandle_t} from '../src/db/Entities.gen';

import type {LoaderContext as $$loaderContext} from './Types.ts';

import type {MarginEvent_t as Entities_MarginEvent_t} from '../src/db/Entities.gen';

import type {Order_t as Entities_Order_t} from '../src/db/Entities.gen';

import type {Position_t as Entities_Position_t} from '../src/db/Entities.gen';

import type {SingleOrMultiple as $$SingleOrMultiple_t} from './bindings/OpaqueTypes';

import type {Trade_t as Entities_Trade_t} from '../src/db/Entities.gen';

import type {entityHandlerContext as Internal_entityHandlerContext} from 'envio/src/Internal.gen';

import type {eventOptions as Internal_eventOptions} from 'envio/src/Internal.gen';

import type {genericContractRegisterArgs as Internal_genericContractRegisterArgs} from 'envio/src/Internal.gen';

import type {genericContractRegister as Internal_genericContractRegister} from 'envio/src/Internal.gen';

import type {genericEvent as Internal_genericEvent} from 'envio/src/Internal.gen';

import type {genericHandlerArgs as Internal_genericHandlerArgs} from 'envio/src/Internal.gen';

import type {genericHandlerWithLoader as Internal_genericHandlerWithLoader} from 'envio/src/Internal.gen';

import type {genericHandler as Internal_genericHandler} from 'envio/src/Internal.gen';

import type {genericLoaderArgs as Internal_genericLoaderArgs} from 'envio/src/Internal.gen';

import type {genericLoader as Internal_genericLoader} from 'envio/src/Internal.gen';

import type {logger as Envio_logger} from 'envio/src/Envio.gen';

import type {t as Address_t} from 'envio/src/Address.gen';

export type id = string;
export type Id = id;

export type contractRegistrations = { readonly log: Envio_logger; readonly addExchange: (_1:Address_t) => void };

export type entityLoaderContext<entity,indexedFieldOperations> = {
  readonly get: (_1:id) => Promise<(undefined | entity)>; 
  readonly getOrThrow: (_1:id, message:(undefined | string)) => Promise<entity>; 
  readonly getWhere: indexedFieldOperations; 
  readonly getOrCreate: (_1:entity) => Promise<entity>; 
  readonly set: (_1:entity) => void; 
  readonly deleteUnsafe: (_1:id) => void
};

export type loaderContext = $$loaderContext;

export type entityHandlerContext<entity> = Internal_entityHandlerContext<entity>;

export type handlerContext = $$handlerContext;

export type candle = Entities_Candle_t;
export type Candle = candle;

export type latestCandle = Entities_LatestCandle_t;
export type LatestCandle = latestCandle;

export type marginEvent = Entities_MarginEvent_t;
export type MarginEvent = marginEvent;

export type order = Entities_Order_t;
export type Order = order;

export type position = Entities_Position_t;
export type Position = position;

export type trade = Entities_Trade_t;
export type Trade = trade;

export type Transaction_t = { readonly hash: string };

export type Block_t = {
  readonly number: number; 
  readonly timestamp: number; 
  readonly hash: string
};

export type AggregatedBlock_t = {
  readonly hash: string; 
  readonly number: number; 
  readonly timestamp: number
};

export type AggregatedTransaction_t = { readonly hash: string };

export type eventLog<params> = Internal_genericEvent<params,Block_t,Transaction_t>;
export type EventLog<params> = eventLog<params>;

export type SingleOrMultiple_t<a> = $$SingleOrMultiple_t<a>;

export type HandlerTypes_args<eventArgs,context> = { readonly event: eventLog<eventArgs>; readonly context: context };

export type HandlerTypes_contractRegisterArgs<eventArgs> = Internal_genericContractRegisterArgs<eventLog<eventArgs>,contractRegistrations>;

export type HandlerTypes_contractRegister<eventArgs> = Internal_genericContractRegister<HandlerTypes_contractRegisterArgs<eventArgs>>;

export type HandlerTypes_loaderArgs<eventArgs> = Internal_genericLoaderArgs<eventLog<eventArgs>,loaderContext>;

export type HandlerTypes_loader<eventArgs,loaderReturn> = Internal_genericLoader<HandlerTypes_loaderArgs<eventArgs>,loaderReturn>;

export type HandlerTypes_handlerArgs<eventArgs,loaderReturn> = Internal_genericHandlerArgs<eventLog<eventArgs>,handlerContext,loaderReturn>;

export type HandlerTypes_handler<eventArgs,loaderReturn> = Internal_genericHandler<HandlerTypes_handlerArgs<eventArgs,loaderReturn>>;

export type HandlerTypes_loaderHandler<eventArgs,loaderReturn,eventFilters> = Internal_genericHandlerWithLoader<HandlerTypes_loader<eventArgs,loaderReturn>,HandlerTypes_handler<eventArgs,loaderReturn>,eventFilters>;

export type HandlerTypes_eventConfig<eventFilters> = Internal_eventOptions<eventFilters>;

export type fnWithEventConfig<fn,eventConfig> = $$fnWithEventConfig<fn,eventConfig>;

export type handlerWithOptions<eventArgs,loaderReturn,eventFilters> = fnWithEventConfig<HandlerTypes_handler<eventArgs,loaderReturn>,HandlerTypes_eventConfig<eventFilters>>;

export type contractRegisterWithOptions<eventArgs,eventFilters> = fnWithEventConfig<HandlerTypes_contractRegister<eventArgs>,HandlerTypes_eventConfig<eventFilters>>;

export type Exchange_chainId = 31337;

export type Exchange_TradeExecuted_eventArgs = {
  readonly buyOrderId: bigint; 
  readonly sellOrderId: bigint; 
  readonly price: bigint; 
  readonly amount: bigint; 
  readonly buyer: Address_t; 
  readonly seller: Address_t
};

export type Exchange_TradeExecuted_block = Block_t;

export type Exchange_TradeExecuted_transaction = Transaction_t;

export type Exchange_TradeExecuted_event = {
  /** The parameters or arguments associated with this event. */
  readonly params: Exchange_TradeExecuted_eventArgs; 
  /** The unique identifier of the blockchain network where this event occurred. */
  readonly chainId: Exchange_chainId; 
  /** The address of the contract that emitted this event. */
  readonly srcAddress: Address_t; 
  /** The index of this event's log within the block. */
  readonly logIndex: number; 
  /** The transaction that triggered this event. Configurable in `config.yaml` via the `field_selection` option. */
  readonly transaction: Exchange_TradeExecuted_transaction; 
  /** The block in which this event was recorded. Configurable in `config.yaml` via the `field_selection` option. */
  readonly block: Exchange_TradeExecuted_block
};

export type Exchange_TradeExecuted_loaderArgs = Internal_genericLoaderArgs<Exchange_TradeExecuted_event,loaderContext>;

export type Exchange_TradeExecuted_loader<loaderReturn> = Internal_genericLoader<Exchange_TradeExecuted_loaderArgs,loaderReturn>;

export type Exchange_TradeExecuted_handlerArgs<loaderReturn> = Internal_genericHandlerArgs<Exchange_TradeExecuted_event,handlerContext,loaderReturn>;

export type Exchange_TradeExecuted_handler<loaderReturn> = Internal_genericHandler<Exchange_TradeExecuted_handlerArgs<loaderReturn>>;

export type Exchange_TradeExecuted_contractRegister = Internal_genericContractRegister<Internal_genericContractRegisterArgs<Exchange_TradeExecuted_event,contractRegistrations>>;

export type Exchange_TradeExecuted_eventFilter = { readonly buyOrderId?: SingleOrMultiple_t<bigint>; readonly sellOrderId?: SingleOrMultiple_t<bigint> };

export type Exchange_TradeExecuted_eventFiltersArgs = { 
/** The unique identifier of the blockchain network where this event occurred. */
readonly chainId: Exchange_chainId; 
/** Addresses of the contracts indexing the event. */
readonly addresses: Address_t[] };

export type Exchange_TradeExecuted_eventFiltersDefinition = 
    Exchange_TradeExecuted_eventFilter
  | Exchange_TradeExecuted_eventFilter[];

export type Exchange_TradeExecuted_eventFilters = 
    Exchange_TradeExecuted_eventFilter
  | Exchange_TradeExecuted_eventFilter[]
  | ((_1:Exchange_TradeExecuted_eventFiltersArgs) => Exchange_TradeExecuted_eventFiltersDefinition);

export type Exchange_PositionUpdated_eventArgs = {
  readonly trader: Address_t; 
  readonly size: bigint; 
  readonly entryPrice: bigint
};

export type Exchange_PositionUpdated_block = Block_t;

export type Exchange_PositionUpdated_transaction = Transaction_t;

export type Exchange_PositionUpdated_event = {
  /** The parameters or arguments associated with this event. */
  readonly params: Exchange_PositionUpdated_eventArgs; 
  /** The unique identifier of the blockchain network where this event occurred. */
  readonly chainId: Exchange_chainId; 
  /** The address of the contract that emitted this event. */
  readonly srcAddress: Address_t; 
  /** The index of this event's log within the block. */
  readonly logIndex: number; 
  /** The transaction that triggered this event. Configurable in `config.yaml` via the `field_selection` option. */
  readonly transaction: Exchange_PositionUpdated_transaction; 
  /** The block in which this event was recorded. Configurable in `config.yaml` via the `field_selection` option. */
  readonly block: Exchange_PositionUpdated_block
};

export type Exchange_PositionUpdated_loaderArgs = Internal_genericLoaderArgs<Exchange_PositionUpdated_event,loaderContext>;

export type Exchange_PositionUpdated_loader<loaderReturn> = Internal_genericLoader<Exchange_PositionUpdated_loaderArgs,loaderReturn>;

export type Exchange_PositionUpdated_handlerArgs<loaderReturn> = Internal_genericHandlerArgs<Exchange_PositionUpdated_event,handlerContext,loaderReturn>;

export type Exchange_PositionUpdated_handler<loaderReturn> = Internal_genericHandler<Exchange_PositionUpdated_handlerArgs<loaderReturn>>;

export type Exchange_PositionUpdated_contractRegister = Internal_genericContractRegister<Internal_genericContractRegisterArgs<Exchange_PositionUpdated_event,contractRegistrations>>;

export type Exchange_PositionUpdated_eventFilter = { readonly trader?: SingleOrMultiple_t<Address_t> };

export type Exchange_PositionUpdated_eventFiltersArgs = { 
/** The unique identifier of the blockchain network where this event occurred. */
readonly chainId: Exchange_chainId; 
/** Addresses of the contracts indexing the event. */
readonly addresses: Address_t[] };

export type Exchange_PositionUpdated_eventFiltersDefinition = 
    Exchange_PositionUpdated_eventFilter
  | Exchange_PositionUpdated_eventFilter[];

export type Exchange_PositionUpdated_eventFilters = 
    Exchange_PositionUpdated_eventFilter
  | Exchange_PositionUpdated_eventFilter[]
  | ((_1:Exchange_PositionUpdated_eventFiltersArgs) => Exchange_PositionUpdated_eventFiltersDefinition);

export type Exchange_MarginDeposited_eventArgs = { readonly trader: Address_t; readonly amount: bigint };

export type Exchange_MarginDeposited_block = Block_t;

export type Exchange_MarginDeposited_transaction = Transaction_t;

export type Exchange_MarginDeposited_event = {
  /** The parameters or arguments associated with this event. */
  readonly params: Exchange_MarginDeposited_eventArgs; 
  /** The unique identifier of the blockchain network where this event occurred. */
  readonly chainId: Exchange_chainId; 
  /** The address of the contract that emitted this event. */
  readonly srcAddress: Address_t; 
  /** The index of this event's log within the block. */
  readonly logIndex: number; 
  /** The transaction that triggered this event. Configurable in `config.yaml` via the `field_selection` option. */
  readonly transaction: Exchange_MarginDeposited_transaction; 
  /** The block in which this event was recorded. Configurable in `config.yaml` via the `field_selection` option. */
  readonly block: Exchange_MarginDeposited_block
};

export type Exchange_MarginDeposited_loaderArgs = Internal_genericLoaderArgs<Exchange_MarginDeposited_event,loaderContext>;

export type Exchange_MarginDeposited_loader<loaderReturn> = Internal_genericLoader<Exchange_MarginDeposited_loaderArgs,loaderReturn>;

export type Exchange_MarginDeposited_handlerArgs<loaderReturn> = Internal_genericHandlerArgs<Exchange_MarginDeposited_event,handlerContext,loaderReturn>;

export type Exchange_MarginDeposited_handler<loaderReturn> = Internal_genericHandler<Exchange_MarginDeposited_handlerArgs<loaderReturn>>;

export type Exchange_MarginDeposited_contractRegister = Internal_genericContractRegister<Internal_genericContractRegisterArgs<Exchange_MarginDeposited_event,contractRegistrations>>;

export type Exchange_MarginDeposited_eventFilter = { readonly trader?: SingleOrMultiple_t<Address_t> };

export type Exchange_MarginDeposited_eventFiltersArgs = { 
/** The unique identifier of the blockchain network where this event occurred. */
readonly chainId: Exchange_chainId; 
/** Addresses of the contracts indexing the event. */
readonly addresses: Address_t[] };

export type Exchange_MarginDeposited_eventFiltersDefinition = 
    Exchange_MarginDeposited_eventFilter
  | Exchange_MarginDeposited_eventFilter[];

export type Exchange_MarginDeposited_eventFilters = 
    Exchange_MarginDeposited_eventFilter
  | Exchange_MarginDeposited_eventFilter[]
  | ((_1:Exchange_MarginDeposited_eventFiltersArgs) => Exchange_MarginDeposited_eventFiltersDefinition);

export type Exchange_MarginWithdrawn_eventArgs = { readonly trader: Address_t; readonly amount: bigint };

export type Exchange_MarginWithdrawn_block = Block_t;

export type Exchange_MarginWithdrawn_transaction = Transaction_t;

export type Exchange_MarginWithdrawn_event = {
  /** The parameters or arguments associated with this event. */
  readonly params: Exchange_MarginWithdrawn_eventArgs; 
  /** The unique identifier of the blockchain network where this event occurred. */
  readonly chainId: Exchange_chainId; 
  /** The address of the contract that emitted this event. */
  readonly srcAddress: Address_t; 
  /** The index of this event's log within the block. */
  readonly logIndex: number; 
  /** The transaction that triggered this event. Configurable in `config.yaml` via the `field_selection` option. */
  readonly transaction: Exchange_MarginWithdrawn_transaction; 
  /** The block in which this event was recorded. Configurable in `config.yaml` via the `field_selection` option. */
  readonly block: Exchange_MarginWithdrawn_block
};

export type Exchange_MarginWithdrawn_loaderArgs = Internal_genericLoaderArgs<Exchange_MarginWithdrawn_event,loaderContext>;

export type Exchange_MarginWithdrawn_loader<loaderReturn> = Internal_genericLoader<Exchange_MarginWithdrawn_loaderArgs,loaderReturn>;

export type Exchange_MarginWithdrawn_handlerArgs<loaderReturn> = Internal_genericHandlerArgs<Exchange_MarginWithdrawn_event,handlerContext,loaderReturn>;

export type Exchange_MarginWithdrawn_handler<loaderReturn> = Internal_genericHandler<Exchange_MarginWithdrawn_handlerArgs<loaderReturn>>;

export type Exchange_MarginWithdrawn_contractRegister = Internal_genericContractRegister<Internal_genericContractRegisterArgs<Exchange_MarginWithdrawn_event,contractRegistrations>>;

export type Exchange_MarginWithdrawn_eventFilter = { readonly trader?: SingleOrMultiple_t<Address_t> };

export type Exchange_MarginWithdrawn_eventFiltersArgs = { 
/** The unique identifier of the blockchain network where this event occurred. */
readonly chainId: Exchange_chainId; 
/** Addresses of the contracts indexing the event. */
readonly addresses: Address_t[] };

export type Exchange_MarginWithdrawn_eventFiltersDefinition = 
    Exchange_MarginWithdrawn_eventFilter
  | Exchange_MarginWithdrawn_eventFilter[];

export type Exchange_MarginWithdrawn_eventFilters = 
    Exchange_MarginWithdrawn_eventFilter
  | Exchange_MarginWithdrawn_eventFilter[]
  | ((_1:Exchange_MarginWithdrawn_eventFiltersArgs) => Exchange_MarginWithdrawn_eventFiltersDefinition);

export type Exchange_OrderPlaced_eventArgs = {
  readonly id: bigint; 
  readonly trader: Address_t; 
  readonly isBuy: boolean; 
  readonly price: bigint; 
  readonly amount: bigint
};

export type Exchange_OrderPlaced_block = Block_t;

export type Exchange_OrderPlaced_transaction = Transaction_t;

export type Exchange_OrderPlaced_event = {
  /** The parameters or arguments associated with this event. */
  readonly params: Exchange_OrderPlaced_eventArgs; 
  /** The unique identifier of the blockchain network where this event occurred. */
  readonly chainId: Exchange_chainId; 
  /** The address of the contract that emitted this event. */
  readonly srcAddress: Address_t; 
  /** The index of this event's log within the block. */
  readonly logIndex: number; 
  /** The transaction that triggered this event. Configurable in `config.yaml` via the `field_selection` option. */
  readonly transaction: Exchange_OrderPlaced_transaction; 
  /** The block in which this event was recorded. Configurable in `config.yaml` via the `field_selection` option. */
  readonly block: Exchange_OrderPlaced_block
};

export type Exchange_OrderPlaced_loaderArgs = Internal_genericLoaderArgs<Exchange_OrderPlaced_event,loaderContext>;

export type Exchange_OrderPlaced_loader<loaderReturn> = Internal_genericLoader<Exchange_OrderPlaced_loaderArgs,loaderReturn>;

export type Exchange_OrderPlaced_handlerArgs<loaderReturn> = Internal_genericHandlerArgs<Exchange_OrderPlaced_event,handlerContext,loaderReturn>;

export type Exchange_OrderPlaced_handler<loaderReturn> = Internal_genericHandler<Exchange_OrderPlaced_handlerArgs<loaderReturn>>;

export type Exchange_OrderPlaced_contractRegister = Internal_genericContractRegister<Internal_genericContractRegisterArgs<Exchange_OrderPlaced_event,contractRegistrations>>;

export type Exchange_OrderPlaced_eventFilter = { readonly id?: SingleOrMultiple_t<bigint>; readonly trader?: SingleOrMultiple_t<Address_t> };

export type Exchange_OrderPlaced_eventFiltersArgs = { 
/** The unique identifier of the blockchain network where this event occurred. */
readonly chainId: Exchange_chainId; 
/** Addresses of the contracts indexing the event. */
readonly addresses: Address_t[] };

export type Exchange_OrderPlaced_eventFiltersDefinition = 
    Exchange_OrderPlaced_eventFilter
  | Exchange_OrderPlaced_eventFilter[];

export type Exchange_OrderPlaced_eventFilters = 
    Exchange_OrderPlaced_eventFilter
  | Exchange_OrderPlaced_eventFilter[]
  | ((_1:Exchange_OrderPlaced_eventFiltersArgs) => Exchange_OrderPlaced_eventFiltersDefinition);

export type Exchange_OrderRemoved_eventArgs = { readonly id: bigint };

export type Exchange_OrderRemoved_block = Block_t;

export type Exchange_OrderRemoved_transaction = Transaction_t;

export type Exchange_OrderRemoved_event = {
  /** The parameters or arguments associated with this event. */
  readonly params: Exchange_OrderRemoved_eventArgs; 
  /** The unique identifier of the blockchain network where this event occurred. */
  readonly chainId: Exchange_chainId; 
  /** The address of the contract that emitted this event. */
  readonly srcAddress: Address_t; 
  /** The index of this event's log within the block. */
  readonly logIndex: number; 
  /** The transaction that triggered this event. Configurable in `config.yaml` via the `field_selection` option. */
  readonly transaction: Exchange_OrderRemoved_transaction; 
  /** The block in which this event was recorded. Configurable in `config.yaml` via the `field_selection` option. */
  readonly block: Exchange_OrderRemoved_block
};

export type Exchange_OrderRemoved_loaderArgs = Internal_genericLoaderArgs<Exchange_OrderRemoved_event,loaderContext>;

export type Exchange_OrderRemoved_loader<loaderReturn> = Internal_genericLoader<Exchange_OrderRemoved_loaderArgs,loaderReturn>;

export type Exchange_OrderRemoved_handlerArgs<loaderReturn> = Internal_genericHandlerArgs<Exchange_OrderRemoved_event,handlerContext,loaderReturn>;

export type Exchange_OrderRemoved_handler<loaderReturn> = Internal_genericHandler<Exchange_OrderRemoved_handlerArgs<loaderReturn>>;

export type Exchange_OrderRemoved_contractRegister = Internal_genericContractRegister<Internal_genericContractRegisterArgs<Exchange_OrderRemoved_event,contractRegistrations>>;

export type Exchange_OrderRemoved_eventFilter = { readonly id?: SingleOrMultiple_t<bigint> };

export type Exchange_OrderRemoved_eventFiltersArgs = { 
/** The unique identifier of the blockchain network where this event occurred. */
readonly chainId: Exchange_chainId; 
/** Addresses of the contracts indexing the event. */
readonly addresses: Address_t[] };

export type Exchange_OrderRemoved_eventFiltersDefinition = 
    Exchange_OrderRemoved_eventFilter
  | Exchange_OrderRemoved_eventFilter[];

export type Exchange_OrderRemoved_eventFilters = 
    Exchange_OrderRemoved_eventFilter
  | Exchange_OrderRemoved_eventFilter[]
  | ((_1:Exchange_OrderRemoved_eventFiltersArgs) => Exchange_OrderRemoved_eventFiltersDefinition);

export type chainId = number;

export type chain = 31337;
