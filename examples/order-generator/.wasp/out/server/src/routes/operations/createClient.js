import { createAction } from '../../middleware/operations.js'
import createClient from '../../actions/createClient.js'

export default createAction(createClient)
