import { type _Client, type _Contract, type _ContractItem, type _Order, type _OrderItem, type UnauthenticatedActionDefinition, type Payload } from 'wasp/server/_types';
export type CreateClient<Input extends Payload = never, Output extends Payload = Payload> = UnauthenticatedActionDefinition<[
    _Client
], Input, Output>;
export type UpsertContract<Input extends Payload = never, Output extends Payload = Payload> = UnauthenticatedActionDefinition<[
    _Contract,
    _ContractItem
], Input, Output>;
export type PlaceOrder<Input extends Payload = never, Output extends Payload = Payload> = UnauthenticatedActionDefinition<[
    _Order,
    _OrderItem,
    _Contract,
    _ContractItem,
    _Client
], Input, Output>;
//# sourceMappingURL=types.d.ts.map