
import { prisma } from 'wasp/server'
import {
  type UnauthenticatedOperationFor,
  createUnauthenticatedOperation,
} from '../wrappers.js'
import { listClients as listClients_ext } from 'wasp/src/server/queries'
import { listContracts as listContracts_ext } from 'wasp/src/server/queries'
import { getContract as getContract_ext } from 'wasp/src/server/queries'
import { listOrders as listOrders_ext } from 'wasp/src/server/queries'

// PRIVATE API
export type ListClients_ext = typeof listClients_ext

// PUBLIC API
export const listClients: UnauthenticatedOperationFor<ListClients_ext> =
  createUnauthenticatedOperation(
    listClients_ext,
    {
      Client: prisma.client,
    },
  )


// PRIVATE API
export type ListContracts_ext = typeof listContracts_ext

// PUBLIC API
export const listContracts: UnauthenticatedOperationFor<ListContracts_ext> =
  createUnauthenticatedOperation(
    listContracts_ext,
    {
      Contract: prisma.contract,
      ContractItem: prisma.contractItem,
    },
  )


// PRIVATE API
export type GetContract_ext = typeof getContract_ext

// PUBLIC API
export const getContract: UnauthenticatedOperationFor<GetContract_ext> =
  createUnauthenticatedOperation(
    getContract_ext,
    {
      Contract: prisma.contract,
      ContractItem: prisma.contractItem,
    },
  )


// PRIVATE API
export type ListOrders_ext = typeof listOrders_ext

// PUBLIC API
export const listOrders: UnauthenticatedOperationFor<ListOrders_ext> =
  createUnauthenticatedOperation(
    listOrders_ext,
    {
      Order: prisma.order,
      OrderItem: prisma.orderItem,
    },
  )

