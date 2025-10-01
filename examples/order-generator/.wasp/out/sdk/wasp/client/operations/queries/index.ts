import { type QueryFor, createQuery } from './core'
import { ListClients_ext } from 'wasp/server/operations/queries'
import { ListContracts_ext } from 'wasp/server/operations/queries'
import { GetContract_ext } from 'wasp/server/operations/queries'
import { ListOrders_ext } from 'wasp/server/operations/queries'

// PUBLIC API
export const listClients: QueryFor<ListClients_ext> = createQuery<ListClients_ext>(
  'operations/list-clients',
  ['Client'],
)

// PUBLIC API
export const listContracts: QueryFor<ListContracts_ext> = createQuery<ListContracts_ext>(
  'operations/list-contracts',
  ['Contract', 'ContractItem'],
)

// PUBLIC API
export const getContract: QueryFor<GetContract_ext> = createQuery<GetContract_ext>(
  'operations/get-contract',
  ['Contract', 'ContractItem'],
)

// PUBLIC API
export const listOrders: QueryFor<ListOrders_ext> = createQuery<ListOrders_ext>(
  'operations/list-orders',
  ['Order', 'OrderItem'],
)

// PRIVATE API (used in SDK)
export { buildAndRegisterQuery } from './core'
