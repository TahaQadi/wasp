import { prisma } from 'wasp/server'

import { upsertContract } from '../../../../../src/server/actions'


export default async function (args, context) {
  return (upsertContract as any)(args, {
    ...context,
    entities: {
      Contract: prisma.contract,
      ContractItem: prisma.contractItem,
    },
  })
}
