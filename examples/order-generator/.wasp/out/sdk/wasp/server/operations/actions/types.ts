import {
  type _Client,
  type _Contract,
  type _ContractItem,
  type _Order,
  type _OrderItem,
  type UnauthenticatedActionDefinition,
  type Payload,
} from 'wasp/server/_types'

// PUBLIC API
export type CreateClient<Input extends Payload = never, Output extends Payload = Payload> = 
  UnauthenticatedActionDefinition<
    [
      _Client,
    ],
    Input,
    Output
  >

// PUBLIC API
export type UpsertContract<Input extends Payload = never, Output extends Payload = Payload> = 
  UnauthenticatedActionDefinition<
    [
      _Contract,
      _ContractItem,
    ],
    Input,
    Output
  >

// PUBLIC API
export type PlaceOrder<Input extends Payload = never, Output extends Payload = Payload> = 
  UnauthenticatedActionDefinition<
    [
      _Order,
      _OrderItem,
      _Contract,
      _ContractItem,
      _Client,
    ],
    Input,
    Output
  >

