import type { ListClients, ListContracts, GetContract, ListOrders } from "wasp/server/operations";
export declare const listClients: ListClients<void, Array<{
    id: string;
    name: string;
    email: string;
}>>;
export declare const listContracts: ListContracts<{
    clientId?: string;
}, any[]>;
export declare const getContract: GetContract<{
    id: string;
}, any>;
export declare const listOrders: ListOrders<{
    clientId?: string;
}, any[]>;
//# sourceMappingURL=queries.d.ts.map