import { prisma } from 'wasp/server'

import { getContract } from '../../../../../src/server/queries'


export default async function (args, context) {
  return (getContract as any)(args, {
    ...context,
    entities: {
      Contract: prisma.contract,
      ContractItem: prisma.contractItem,
    },
  })
}
