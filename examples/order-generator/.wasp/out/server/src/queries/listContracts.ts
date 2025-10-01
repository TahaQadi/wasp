import { prisma } from 'wasp/server'

import { listContracts } from '../../../../../src/server/queries'


export default async function (args, context) {
  return (listContracts as any)(args, {
    ...context,
    entities: {
      Contract: prisma.contract,
      ContractItem: prisma.contractItem,
    },
  })
}
