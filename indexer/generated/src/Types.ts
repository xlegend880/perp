// This file is to dynamically generate TS types
// which we can't get using GenType
// Use @genType.import to link the types back to ReScript code

import type { Logger, EffectCaller } from "envio";
import type * as Entities from "./db/Entities.gen.ts";

export type LoaderContext = {
  /**
   * Access the logger instance with event as a context. The logs will be displayed in the console and Envio Hosted Service.
   */
  readonly log: Logger;
  /**
   * Call the provided Effect with the given input.
   * Effects are the best for external calls with automatic deduplication, error handling and caching.
   * Define a new Effect using createEffect outside of the handler.
   */
  readonly effect: EffectCaller;
  /**
   * True when the handlers run in preload mode - in parallel for the whole batch.
   * Handlers run twice per batch of events, and the first time is the "preload" run
   * During preload entities aren't set, logs are ignored and exceptions are silently swallowed.
   * Preload mode is the best time to populate data to in-memory cache.
   * After preload the handler will run for the second time in sequential order of events.
   */
  readonly isPreload: boolean;
  /**
   * Per-chain state information accessible in event handlers and block handlers.
   * Each chain ID maps to an object containing chain-specific state:
   * - isReady: true when the chain has completed initial sync and is processing live events,
   *            false during historical synchronization
   */
  readonly chains: {
    [chainId: string]: {
      readonly isReady: boolean;
    };
  };
  readonly Candle: {
    /**
     * Load the entity Candle from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.Candle_t | undefined>,
    /**
     * Load the entity Candle from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.Candle_t>,
    readonly getWhere: Entities.Candle_indexedFieldOperations,
    /**
     * Returns the entity Candle from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.Candle_t) => Promise<Entities.Candle_t>,
    /**
     * Set the entity Candle in the storage.
     */
    readonly set: (entity: Entities.Candle_t) => void,
    /**
     * Delete the entity Candle from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly LatestCandle: {
    /**
     * Load the entity LatestCandle from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.LatestCandle_t | undefined>,
    /**
     * Load the entity LatestCandle from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.LatestCandle_t>,
    readonly getWhere: Entities.LatestCandle_indexedFieldOperations,
    /**
     * Returns the entity LatestCandle from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.LatestCandle_t) => Promise<Entities.LatestCandle_t>,
    /**
     * Set the entity LatestCandle in the storage.
     */
    readonly set: (entity: Entities.LatestCandle_t) => void,
    /**
     * Delete the entity LatestCandle from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly MarginEvent: {
    /**
     * Load the entity MarginEvent from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.MarginEvent_t | undefined>,
    /**
     * Load the entity MarginEvent from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.MarginEvent_t>,
    readonly getWhere: Entities.MarginEvent_indexedFieldOperations,
    /**
     * Returns the entity MarginEvent from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.MarginEvent_t) => Promise<Entities.MarginEvent_t>,
    /**
     * Set the entity MarginEvent in the storage.
     */
    readonly set: (entity: Entities.MarginEvent_t) => void,
    /**
     * Delete the entity MarginEvent from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly Order: {
    /**
     * Load the entity Order from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.Order_t | undefined>,
    /**
     * Load the entity Order from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.Order_t>,
    readonly getWhere: Entities.Order_indexedFieldOperations,
    /**
     * Returns the entity Order from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.Order_t) => Promise<Entities.Order_t>,
    /**
     * Set the entity Order in the storage.
     */
    readonly set: (entity: Entities.Order_t) => void,
    /**
     * Delete the entity Order from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly Position: {
    /**
     * Load the entity Position from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.Position_t | undefined>,
    /**
     * Load the entity Position from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.Position_t>,
    readonly getWhere: Entities.Position_indexedFieldOperations,
    /**
     * Returns the entity Position from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.Position_t) => Promise<Entities.Position_t>,
    /**
     * Set the entity Position in the storage.
     */
    readonly set: (entity: Entities.Position_t) => void,
    /**
     * Delete the entity Position from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly Trade: {
    /**
     * Load the entity Trade from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.Trade_t | undefined>,
    /**
     * Load the entity Trade from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.Trade_t>,
    readonly getWhere: Entities.Trade_indexedFieldOperations,
    /**
     * Returns the entity Trade from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.Trade_t) => Promise<Entities.Trade_t>,
    /**
     * Set the entity Trade in the storage.
     */
    readonly set: (entity: Entities.Trade_t) => void,
    /**
     * Delete the entity Trade from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
};

export type HandlerContext = {
  /**
   * Access the logger instance with event as a context. The logs will be displayed in the console and Envio Hosted Service.
   */
  readonly log: Logger;
  /**
   * Call the provided Effect with the given input.
   * Effects are the best for external calls with automatic deduplication, error handling and caching.
   * Define a new Effect using createEffect outside of the handler.
   */
  readonly effect: EffectCaller;
  /**
   * Per-chain state information accessible in event handlers and block handlers.
   * Each chain ID maps to an object containing chain-specific state:
   * - isReady: true when the chain has completed initial sync and is processing live events,
   *            false during historical synchronization
   */
  readonly chains: {
    [chainId: string]: {
      readonly isReady: boolean;
    };
  };
  readonly Candle: {
    /**
     * Load the entity Candle from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.Candle_t | undefined>,
    /**
     * Load the entity Candle from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.Candle_t>,
    /**
     * Returns the entity Candle from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.Candle_t) => Promise<Entities.Candle_t>,
    /**
     * Set the entity Candle in the storage.
     */
    readonly set: (entity: Entities.Candle_t) => void,
    /**
     * Delete the entity Candle from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly LatestCandle: {
    /**
     * Load the entity LatestCandle from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.LatestCandle_t | undefined>,
    /**
     * Load the entity LatestCandle from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.LatestCandle_t>,
    /**
     * Returns the entity LatestCandle from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.LatestCandle_t) => Promise<Entities.LatestCandle_t>,
    /**
     * Set the entity LatestCandle in the storage.
     */
    readonly set: (entity: Entities.LatestCandle_t) => void,
    /**
     * Delete the entity LatestCandle from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly MarginEvent: {
    /**
     * Load the entity MarginEvent from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.MarginEvent_t | undefined>,
    /**
     * Load the entity MarginEvent from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.MarginEvent_t>,
    /**
     * Returns the entity MarginEvent from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.MarginEvent_t) => Promise<Entities.MarginEvent_t>,
    /**
     * Set the entity MarginEvent in the storage.
     */
    readonly set: (entity: Entities.MarginEvent_t) => void,
    /**
     * Delete the entity MarginEvent from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly Order: {
    /**
     * Load the entity Order from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.Order_t | undefined>,
    /**
     * Load the entity Order from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.Order_t>,
    /**
     * Returns the entity Order from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.Order_t) => Promise<Entities.Order_t>,
    /**
     * Set the entity Order in the storage.
     */
    readonly set: (entity: Entities.Order_t) => void,
    /**
     * Delete the entity Order from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly Position: {
    /**
     * Load the entity Position from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.Position_t | undefined>,
    /**
     * Load the entity Position from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.Position_t>,
    /**
     * Returns the entity Position from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.Position_t) => Promise<Entities.Position_t>,
    /**
     * Set the entity Position in the storage.
     */
    readonly set: (entity: Entities.Position_t) => void,
    /**
     * Delete the entity Position from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
  readonly Trade: {
    /**
     * Load the entity Trade from the storage by ID.
     * If the entity is not found, returns undefined.
     */
    readonly get: (id: string) => Promise<Entities.Trade_t | undefined>,
    /**
     * Load the entity Trade from the storage by ID.
     * If the entity is not found, throws an error.
     */
    readonly getOrThrow: (id: string, message?: string) => Promise<Entities.Trade_t>,
    /**
     * Returns the entity Trade from the storage by ID.
     * If the entity is not found, creates it using provided parameters and returns it.
     */
    readonly getOrCreate: (entity: Entities.Trade_t) => Promise<Entities.Trade_t>,
    /**
     * Set the entity Trade in the storage.
     */
    readonly set: (entity: Entities.Trade_t) => void,
    /**
     * Delete the entity Trade from the storage.
     *
     * The 'deleteUnsafe' method is experimental and unsafe. You should manually handle all entity references after deletion to maintain database consistency.
     */
    readonly deleteUnsafe: (id: string) => void,
  }
};
