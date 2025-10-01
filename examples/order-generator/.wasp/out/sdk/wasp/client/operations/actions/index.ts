import { type ActionFor, createAction } from './core'
import { CreateClient_ext } from 'wasp/server/operations/actions'
import { UpsertContract_ext } from 'wasp/server/operations/actions'
import { PlaceOrder_ext } from 'wasp/server/operations/actions'

// PUBLIC API
export const createClient: ActionFor<CreateClient_ext> = createAction<CreateClient_ext>(
  'operations/create-client',
  ['Client'],
)

// PUBLIC API
export const upsertContract: ActionFor<UpsertContract_ext> = createAction<UpsertContract_ext>(
  'operations/upsert-contract',
  ['Contract', 'ContractItem'],
)

// PUBLIC API
export const placeOrder: ActionFor<PlaceOrder_ext> = createAction<PlaceOrder_ext>(
  'operations/place-order',
  ['Order', 'OrderItem', 'Contract', 'ContractItem', 'Client'],
)
