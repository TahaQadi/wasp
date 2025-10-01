import { type _Client, type _Contract, type _ContractItem, type _Order, type _OrderItem, type UnauthenticatedQueryDefinition, type Payload } from 'wasp/server/_types';
export type ListClients<Input extends Payload = never, Output extends Payload = Payload> = UnauthenticatedQueryDefinition<[
    _Client
], Input, Output>;
export type ListContracts<Input extends Payload = never, Output extends Payload = Payload> = UnauthenticatedQueryDefinition<[
    _Contract,
    _ContractItem
], Input, Output>;
export type GetContract<Input extends Payload = never, Output extends Payload = Payload> = UnauthenticatedQueryDefinition<[
    _Contract,
    _ContractItem
], Input, Output>;
export type ListOrders<Input extends Payload = never, Output extends Payload = Payload> = UnauthenticatedQueryDefinition<[
    _Order,
    _OrderItem
], Input, Output>;
//# sourceMappingURL=types.d.ts.map