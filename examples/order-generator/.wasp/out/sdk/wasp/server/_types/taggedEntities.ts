// Wasp internally uses the types defined in this file for typing entity maps in
// operation contexts.
//
// We must explicitly tag all entities with their name to avoid issues with
// structural typing. See https://github.com/wasp-lang/wasp/pull/982 for details.
import { 
  type Entity, 
  type EntityName,
  type Client,
  type Contract,
  type ContractItem,
  type Order,
  type OrderItem,
} from 'wasp/entities'

export type _Client = WithName<Client, "Client">
export type _Contract = WithName<Contract, "Contract">
export type _ContractItem = WithName<ContractItem, "ContractItem">
export type _Order = WithName<Order, "Order">
export type _OrderItem = WithName<OrderItem, "OrderItem">

export type _Entity = 
  | _Client
  | _Contract
  | _ContractItem
  | _Order
  | _OrderItem
  | never

type WithName<E extends Entity, Name extends EntityName> = 
  E & { _entityName: Name }
