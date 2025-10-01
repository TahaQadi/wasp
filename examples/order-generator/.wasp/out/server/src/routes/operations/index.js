import express from 'express'


import createClient from './createClient.js'
import upsertContract from './upsertContract.js'
import placeOrder from './placeOrder.js'
import listClients from './listClients.js'
import listContracts from './listContracts.js'
import getContract from './getContract.js'
import listOrders from './listOrders.js'

const router = express.Router()

router.post('/create-client', createClient)
router.post('/upsert-contract', upsertContract)
router.post('/place-order', placeOrder)
router.post('/list-clients', listClients)
router.post('/list-contracts', listContracts)
router.post('/get-contract', getContract)
router.post('/list-orders', listOrders)

export default router
