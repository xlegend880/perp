/* TypeScript file generated from Handlers.res by genType. */

/* eslint-disable */
/* tslint:disable */

const HandlersJS = require('./Handlers.res.js');

import type {Exchange_MarginDeposited_eventFilters as Types_Exchange_MarginDeposited_eventFilters} from './Types.gen';

import type {Exchange_MarginDeposited_event as Types_Exchange_MarginDeposited_event} from './Types.gen';

import type {Exchange_MarginWithdrawn_eventFilters as Types_Exchange_MarginWithdrawn_eventFilters} from './Types.gen';

import type {Exchange_MarginWithdrawn_event as Types_Exchange_MarginWithdrawn_event} from './Types.gen';

import type {Exchange_OrderPlaced_eventFilters as Types_Exchange_OrderPlaced_eventFilters} from './Types.gen';

import type {Exchange_OrderPlaced_event as Types_Exchange_OrderPlaced_event} from './Types.gen';

import type {Exchange_OrderRemoved_eventFilters as Types_Exchange_OrderRemoved_eventFilters} from './Types.gen';

import type {Exchange_OrderRemoved_event as Types_Exchange_OrderRemoved_event} from './Types.gen';

import type {Exchange_PositionUpdated_eventFilters as Types_Exchange_PositionUpdated_eventFilters} from './Types.gen';

import type {Exchange_PositionUpdated_event as Types_Exchange_PositionUpdated_event} from './Types.gen';

import type {Exchange_TradeExecuted_eventFilters as Types_Exchange_TradeExecuted_eventFilters} from './Types.gen';

import type {Exchange_TradeExecuted_event as Types_Exchange_TradeExecuted_event} from './Types.gen';

import type {HandlerTypes_eventConfig as Types_HandlerTypes_eventConfig} from './Types.gen';

import type {chain as Types_chain} from './Types.gen';

import type {contractRegistrations as Types_contractRegistrations} from './Types.gen';

import type {fnWithEventConfig as Types_fnWithEventConfig} from './Types.gen';

import type {genericContractRegisterArgs as Internal_genericContractRegisterArgs} from 'envio/src/Internal.gen';

import type {genericContractRegister as Internal_genericContractRegister} from 'envio/src/Internal.gen';

import type {genericHandlerArgs as Internal_genericHandlerArgs} from 'envio/src/Internal.gen';

import type {genericHandlerWithLoader as Internal_genericHandlerWithLoader} from 'envio/src/Internal.gen';

import type {genericHandler as Internal_genericHandler} from 'envio/src/Internal.gen';

import type {genericLoaderArgs as Internal_genericLoaderArgs} from 'envio/src/Internal.gen';

import type {genericLoader as Internal_genericLoader} from 'envio/src/Internal.gen';

import type {handlerContext as Types_handlerContext} from './Types.gen';

import type {loaderContext as Types_loaderContext} from './Types.gen';

import type {onBlockArgs as Envio_onBlockArgs} from 'envio/src/Envio.gen';

import type {onBlockOptions as Envio_onBlockOptions} from 'envio/src/Envio.gen';

export const Exchange_TradeExecuted_contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_TradeExecuted_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_TradeExecuted_eventFilters>> = HandlersJS.Exchange.TradeExecuted.contractRegister as any;

export const Exchange_TradeExecuted_handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_TradeExecuted_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_TradeExecuted_eventFilters>> = HandlersJS.Exchange.TradeExecuted.handler as any;

export const Exchange_TradeExecuted_handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_TradeExecuted_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_TradeExecuted_event,Types_handlerContext,loaderReturn>>,Types_Exchange_TradeExecuted_eventFilters>) => void = HandlersJS.Exchange.TradeExecuted.handlerWithLoader as any;

export const Exchange_PositionUpdated_contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_PositionUpdated_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_PositionUpdated_eventFilters>> = HandlersJS.Exchange.PositionUpdated.contractRegister as any;

export const Exchange_PositionUpdated_handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_PositionUpdated_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_PositionUpdated_eventFilters>> = HandlersJS.Exchange.PositionUpdated.handler as any;

export const Exchange_PositionUpdated_handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_PositionUpdated_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_PositionUpdated_event,Types_handlerContext,loaderReturn>>,Types_Exchange_PositionUpdated_eventFilters>) => void = HandlersJS.Exchange.PositionUpdated.handlerWithLoader as any;

export const Exchange_MarginDeposited_contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_MarginDeposited_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_MarginDeposited_eventFilters>> = HandlersJS.Exchange.MarginDeposited.contractRegister as any;

export const Exchange_MarginDeposited_handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_MarginDeposited_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_MarginDeposited_eventFilters>> = HandlersJS.Exchange.MarginDeposited.handler as any;

export const Exchange_MarginDeposited_handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_MarginDeposited_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_MarginDeposited_event,Types_handlerContext,loaderReturn>>,Types_Exchange_MarginDeposited_eventFilters>) => void = HandlersJS.Exchange.MarginDeposited.handlerWithLoader as any;

export const Exchange_MarginWithdrawn_contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_MarginWithdrawn_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_MarginWithdrawn_eventFilters>> = HandlersJS.Exchange.MarginWithdrawn.contractRegister as any;

export const Exchange_MarginWithdrawn_handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_MarginWithdrawn_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_MarginWithdrawn_eventFilters>> = HandlersJS.Exchange.MarginWithdrawn.handler as any;

export const Exchange_MarginWithdrawn_handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_MarginWithdrawn_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_MarginWithdrawn_event,Types_handlerContext,loaderReturn>>,Types_Exchange_MarginWithdrawn_eventFilters>) => void = HandlersJS.Exchange.MarginWithdrawn.handlerWithLoader as any;

export const Exchange_OrderPlaced_contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_OrderPlaced_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_OrderPlaced_eventFilters>> = HandlersJS.Exchange.OrderPlaced.contractRegister as any;

export const Exchange_OrderPlaced_handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_OrderPlaced_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_OrderPlaced_eventFilters>> = HandlersJS.Exchange.OrderPlaced.handler as any;

export const Exchange_OrderPlaced_handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_OrderPlaced_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_OrderPlaced_event,Types_handlerContext,loaderReturn>>,Types_Exchange_OrderPlaced_eventFilters>) => void = HandlersJS.Exchange.OrderPlaced.handlerWithLoader as any;

export const Exchange_OrderRemoved_contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_OrderRemoved_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_OrderRemoved_eventFilters>> = HandlersJS.Exchange.OrderRemoved.contractRegister as any;

export const Exchange_OrderRemoved_handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_OrderRemoved_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_OrderRemoved_eventFilters>> = HandlersJS.Exchange.OrderRemoved.handler as any;

export const Exchange_OrderRemoved_handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_OrderRemoved_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_OrderRemoved_event,Types_handlerContext,loaderReturn>>,Types_Exchange_OrderRemoved_eventFilters>) => void = HandlersJS.Exchange.OrderRemoved.handlerWithLoader as any;

/** Register a Block Handler. It'll be called for every block by default. */
export const onBlock: (_1:Envio_onBlockOptions<Types_chain>, _2:((_1:Envio_onBlockArgs<Types_handlerContext>) => Promise<void>)) => void = HandlersJS.onBlock as any;

export const Exchange: {
  TradeExecuted: {
    handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_TradeExecuted_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_TradeExecuted_event,Types_handlerContext,loaderReturn>>,Types_Exchange_TradeExecuted_eventFilters>) => void; 
    handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_TradeExecuted_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_TradeExecuted_eventFilters>>; 
    contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_TradeExecuted_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_TradeExecuted_eventFilters>>
  }; 
  MarginDeposited: {
    handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_MarginDeposited_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_MarginDeposited_event,Types_handlerContext,loaderReturn>>,Types_Exchange_MarginDeposited_eventFilters>) => void; 
    handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_MarginDeposited_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_MarginDeposited_eventFilters>>; 
    contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_MarginDeposited_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_MarginDeposited_eventFilters>>
  }; 
  OrderPlaced: {
    handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_OrderPlaced_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_OrderPlaced_event,Types_handlerContext,loaderReturn>>,Types_Exchange_OrderPlaced_eventFilters>) => void; 
    handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_OrderPlaced_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_OrderPlaced_eventFilters>>; 
    contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_OrderPlaced_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_OrderPlaced_eventFilters>>
  }; 
  MarginWithdrawn: {
    handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_MarginWithdrawn_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_MarginWithdrawn_event,Types_handlerContext,loaderReturn>>,Types_Exchange_MarginWithdrawn_eventFilters>) => void; 
    handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_MarginWithdrawn_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_MarginWithdrawn_eventFilters>>; 
    contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_MarginWithdrawn_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_MarginWithdrawn_eventFilters>>
  }; 
  PositionUpdated: {
    handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_PositionUpdated_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_PositionUpdated_event,Types_handlerContext,loaderReturn>>,Types_Exchange_PositionUpdated_eventFilters>) => void; 
    handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_PositionUpdated_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_PositionUpdated_eventFilters>>; 
    contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_PositionUpdated_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_PositionUpdated_eventFilters>>
  }; 
  OrderRemoved: {
    handlerWithLoader: <loaderReturn>(_1:Internal_genericHandlerWithLoader<Internal_genericLoader<Internal_genericLoaderArgs<Types_Exchange_OrderRemoved_event,Types_loaderContext>,loaderReturn>,Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_OrderRemoved_event,Types_handlerContext,loaderReturn>>,Types_Exchange_OrderRemoved_eventFilters>) => void; 
    handler: Types_fnWithEventConfig<Internal_genericHandler<Internal_genericHandlerArgs<Types_Exchange_OrderRemoved_event,Types_handlerContext,void>>,Types_HandlerTypes_eventConfig<Types_Exchange_OrderRemoved_eventFilters>>; 
    contractRegister: Types_fnWithEventConfig<Internal_genericContractRegister<Internal_genericContractRegisterArgs<Types_Exchange_OrderRemoved_event,Types_contractRegistrations>>,Types_HandlerTypes_eventConfig<Types_Exchange_OrderRemoved_eventFilters>>
  }
} = HandlersJS.Exchange as any;
