import { prisma } from 'wasp/server'

import { listOrders } from '../../../../../src/server/queries'


export default async function (args, context) {
  return (listOrders as any)(args, {
    ...context,
    entities: {
      Order: prisma.order,
      OrderItem: prisma.orderItem,
    },
  })
}
