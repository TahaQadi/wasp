import { createQuery } from './core';
// PUBLIC API
export const listClients = createQuery('operations/list-clients', ['Client']);
// PUBLIC API
export const listContracts = createQuery('operations/list-contracts', ['Contract', 'ContractItem']);
// PUBLIC API
export const getContract = createQuery('operations/get-contract', ['Contract', 'ContractItem']);
// PUBLIC API
export const listOrders = createQuery('operations/list-orders', ['Order', 'OrderItem']);
// PRIVATE API (used in SDK)
export { buildAndRegisterQuery } from './core';
//# sourceMappingURL=index.js.map