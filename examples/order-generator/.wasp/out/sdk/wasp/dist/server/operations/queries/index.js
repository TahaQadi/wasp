import { prisma } from 'wasp/server';
import { createUnauthenticatedOperation, } from '../wrappers.js';
import { listClients as listClients_ext } from 'wasp/src/server/queries';
import { listContracts as listContracts_ext } from 'wasp/src/server/queries';
import { getContract as getContract_ext } from 'wasp/src/server/queries';
import { listOrders as listOrders_ext } from 'wasp/src/server/queries';
// PUBLIC API
export const listClients = createUnauthenticatedOperation(listClients_ext, {
    Client: prisma.client,
});
// PUBLIC API
export const listContracts = createUnauthenticatedOperation(listContracts_ext, {
    Contract: prisma.contract,
    ContractItem: prisma.contractItem,
});
// PUBLIC API
export const getContract = createUnauthenticatedOperation(getContract_ext, {
    Contract: prisma.contract,
    ContractItem: prisma.contractItem,
});
// PUBLIC API
export const listOrders = createUnauthenticatedOperation(listOrders_ext, {
    Order: prisma.order,
    OrderItem: prisma.orderItem,
});
//# sourceMappingURL=index.js.map