import { prisma } from 'wasp/server'

import { listClients } from '../../../../../src/server/queries'


export default async function (args, context) {
  return (listClients as any)(args, {
    ...context,
    entities: {
      Client: prisma.client,
    },
  })
}
