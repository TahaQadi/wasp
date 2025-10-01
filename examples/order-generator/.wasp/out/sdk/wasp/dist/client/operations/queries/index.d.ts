import { type QueryFor } from './core';
import { ListClients_ext } from 'wasp/server/operations/queries';
import { ListContracts_ext } from 'wasp/server/operations/queries';
import { GetContract_ext } from 'wasp/server/operations/queries';
import { ListOrders_ext } from 'wasp/server/operations/queries';
export declare const listClients: QueryFor<ListClients_ext>;
export declare const listContracts: QueryFor<ListContracts_ext>;
export declare const getContract: QueryFor<GetContract_ext>;
export declare const listOrders: QueryFor<ListOrders_ext>;
export { buildAndRegisterQuery } from './core';
//# sourceMappingURL=index.d.ts.map