
import { prisma } from 'wasp/server'
import {
  type UnauthenticatedOperationFor,
  createUnauthenticatedOperation,
} from '../wrappers.js'
import { createClient as createClient_ext } from 'wasp/src/server/actions'
import { upsertContract as upsertContract_ext } from 'wasp/src/server/actions'
import { placeOrder as placeOrder_ext } from 'wasp/src/server/actions'

// PRIVATE API
export type CreateClient_ext = typeof createClient_ext

// PUBLIC API
export const createClient: UnauthenticatedOperationFor<CreateClient_ext> =
  createUnauthenticatedOperation(
    createClient_ext,
    {
      Client: prisma.client,
    },
  )

// PRIVATE API
export type UpsertContract_ext = typeof upsertContract_ext

// PUBLIC API
export const upsertContract: UnauthenticatedOperationFor<UpsertContract_ext> =
  createUnauthenticatedOperation(
    upsertContract_ext,
    {
      Contract: prisma.contract,
      ContractItem: prisma.contractItem,
    },
  )

// PRIVATE API
export type PlaceOrder_ext = typeof placeOrder_ext

// PUBLIC API
export const placeOrder: UnauthenticatedOperationFor<PlaceOrder_ext> =
  createUnauthenticatedOperation(
    placeOrder_ext,
    {
      Order: prisma.order,
      OrderItem: prisma.orderItem,
      Contract: prisma.contract,
      ContractItem: prisma.contractItem,
      Client: prisma.client,
    },
  )
