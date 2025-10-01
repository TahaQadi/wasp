
import {
  type _Client,
  type _Contract,
  type _ContractItem,
  type _Order,
  type _OrderItem,
  type UnauthenticatedQueryDefinition,
  type Payload,
} from 'wasp/server/_types'

// PUBLIC API
export type ListClients<Input extends Payload = never, Output extends Payload = Payload> = 
  UnauthenticatedQueryDefinition<
    [
      _Client,
    ],
    Input,
    Output
  >

// PUBLIC API
export type ListContracts<Input extends Payload = never, Output extends Payload = Payload> = 
  UnauthenticatedQueryDefinition<
    [
      _Contract,
      _ContractItem,
    ],
    Input,
    Output
  >

// PUBLIC API
export type GetContract<Input extends Payload = never, Output extends Payload = Payload> = 
  UnauthenticatedQueryDefinition<
    [
      _Contract,
      _ContractItem,
    ],
    Input,
    Output
  >

// PUBLIC API
export type ListOrders<Input extends Payload = never, Output extends Payload = Payload> = 
  UnauthenticatedQueryDefinition<
    [
      _Order,
      _OrderItem,
    ],
    Input,
    Output
  >

