import { type UnauthenticatedOperationFor } from '../wrappers.js';
import { listClients as listClients_ext } from 'wasp/src/server/queries';
import { listContracts as listContracts_ext } from 'wasp/src/server/queries';
import { getContract as getContract_ext } from 'wasp/src/server/queries';
import { listOrders as listOrders_ext } from 'wasp/src/server/queries';
export type ListClients_ext = typeof listClients_ext;
export declare const listClients: UnauthenticatedOperationFor<ListClients_ext>;
export type ListContracts_ext = typeof listContracts_ext;
export declare const listContracts: UnauthenticatedOperationFor<ListContracts_ext>;
export type GetContract_ext = typeof getContract_ext;
export declare const getContract: UnauthenticatedOperationFor<GetContract_ext>;
export type ListOrders_ext = typeof listOrders_ext;
export declare const listOrders: UnauthenticatedOperationFor<ListOrders_ext>;
//# sourceMappingURL=index.d.ts.map