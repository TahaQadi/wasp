import { prisma } from 'wasp/server'

import { placeOrder } from '../../../../../src/server/actions'


export default async function (args, context) {
  return (placeOrder as any)(args, {
    ...context,
    entities: {
      Order: prisma.order,
      OrderItem: prisma.orderItem,
      Contract: prisma.contract,
      ContractItem: prisma.contractItem,
      Client: prisma.client,
    },
  })
}
