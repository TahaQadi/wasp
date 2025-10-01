import { prisma } from 'wasp/server'

import { createClient } from '../../../../../src/server/actions'


export default async function (args, context) {
  return (createClient as any)(args, {
    ...context,
    entities: {
      Client: prisma.client,
    },
  })
}
