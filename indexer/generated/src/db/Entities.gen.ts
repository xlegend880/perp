/* TypeScript file generated from Entities.res by genType. */

/* eslint-disable */
/* tslint:disable */

export type id = string;

export type whereOperations<entity,fieldType> = {
  readonly eq: (_1:fieldType) => Promise<entity[]>; 
  readonly gt: (_1:fieldType) => Promise<entity[]>; 
  readonly lt: (_1:fieldType) => Promise<entity[]>
};

export type Candle_t = {
  readonly closePrice: bigint; 
  readonly highPrice: bigint; 
  readonly id: id; 
  readonly lowPrice: bigint; 
  readonly openPrice: bigint; 
  readonly resolution: string; 
  readonly timestamp: number; 
  readonly volume: bigint
};

export type Candle_indexedFieldOperations = {};

export type LatestCandle_t = {
  readonly closePrice: bigint; 
  readonly id: id; 
  readonly timestamp: number
};

export type LatestCandle_indexedFieldOperations = {};

export type MarginEvent_t = {
  readonly amount: bigint; 
  readonly eventType: string; 
  readonly id: id; 
  readonly timestamp: number; 
  readonly trader: string; 
  readonly txHash: string
};

export type MarginEvent_indexedFieldOperations = {};

export type Order_t = {
  readonly amount: bigint; 
  readonly id: id; 
  readonly initialAmount: bigint; 
  readonly isBuy: boolean; 
  readonly price: bigint; 
  readonly status: string; 
  readonly timestamp: number; 
  readonly trader: string
};

export type Order_indexedFieldOperations = {};

export type Position_t = {
  readonly entryPrice: bigint; 
  readonly id: id; 
  readonly size: bigint; 
  readonly trader: string
};

export type Position_indexedFieldOperations = {};

export type Trade_t = {
  readonly amount: bigint; 
  readonly buyOrderId: bigint; 
  readonly buyer: string; 
  readonly id: id; 
  readonly price: bigint; 
  readonly sellOrderId: bigint; 
  readonly seller: string; 
  readonly timestamp: number; 
  readonly txHash: string
};

export type Trade_indexedFieldOperations = {};
