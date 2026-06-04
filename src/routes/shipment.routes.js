const { Router } = require('express')
const auth = require('../middlewares/auth.middleware')
const validate = require('../middlewares/validate.middleware')
const { createShipmentSchema, updateStatusSchema } = require('../validators/shipment.validator')
const shipmentController = require('../controllers/shipment.controller')

const router = Router()

router.get('/', auth, shipmentController.getShipments)
router.get('/:id', auth, shipmentController.getShipmentById)
router.post('/', auth, validate(createShipmentSchema), shipmentController.createShipment)
router.patch('/:id/status', auth, validate(updateStatusSchema), shipmentController.updateStatus)
router.delete('/:id', auth, shipmentController.deleteShipment)

module.exports = router