import { createAction } from './core';
// PUBLIC API
export const createClient = createAction('operations/create-client', ['Client']);
// PUBLIC API
export const upsertContract = createAction('operations/upsert-contract', ['Contract', 'ContractItem']);
// PUBLIC API
export const placeOrder = createAction('operations/place-order', ['Order', 'OrderItem', 'Contract', 'ContractItem', 'Client']);
//# sourceMappingURL=index.js.map