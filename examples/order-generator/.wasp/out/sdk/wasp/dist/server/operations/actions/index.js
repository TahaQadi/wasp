import { prisma } from 'wasp/server';
import { createUnauthenticatedOperation, } from '../wrappers.js';
import { createClient as createClient_ext } from 'wasp/src/server/actions';
import { upsertContract as upsertContract_ext } from 'wasp/src/server/actions';
import { placeOrder as placeOrder_ext } from 'wasp/src/server/actions';
// PUBLIC API
export const createClient = createUnauthenticatedOperation(createClient_ext, {
    Client: prisma.client,
});
// PUBLIC API
export const upsertContract = createUnauthenticatedOperation(upsertContract_ext, {
    Contract: prisma.contract,
    ContractItem: prisma.contractItem,
});
// PUBLIC API
export const placeOrder = createUnauthenticatedOperation(placeOrder_ext, {
    Order: prisma.order,
    OrderItem: prisma.orderItem,
    Contract: prisma.contract,
    ContractItem: prisma.contractItem,
    Client: prisma.client,
});
//# sourceMappingURL=index.js.map