import {
  type Client,
  type Contract,
  type ContractItem,
  type Order,
  type OrderItem,
} from "@prisma/client"

export {
  type Client,
  type Contract,
  type ContractItem,
  type Order,
  type OrderItem,
} from "@prisma/client"

export type Entity = 
  | Client
  | Contract
  | ContractItem
  | Order
  | OrderItem
  | never

export type EntityName = 
  | "Client"
  | "Contract"
  | "ContractItem"
  | "Order"
  | "OrderItem"
  | never
