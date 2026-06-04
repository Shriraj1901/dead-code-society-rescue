const shipmentService = require('../services/shipment.service')

/**
 * Lists all shipments for the authenticated user.
 */
const getShipments = async (req, res, next) => {
  try {
    const shipments = await shipmentService.getShipments(req.userId)
    res.json({ status: 'success', results: shipments.length, data: shipments })
  } catch (err) {
    next(err)
  }
}

/**
 * Gets a single shipment by ID.
 */
const getShipmentById = async (req, res, next) => {
  try {
    const shipment = await shipmentService.getShipmentById(req.params.id, req.userId, req.userRole)
    res.json(shipment)
  } catch (err) {
    next(err)
  }
}

/**
 * Creates a new shipment.
 */
const createShipment = async (req, res, next) => {
  try {
    const shipment = await shipmentService.createShipment(req.body, req.userId)
    res.status(201).json(shipment)
  } catch (err) {
    next(err)
  }
}

/**
 * Updates a shipment's status.
 */
const updateStatus = async (req, res, next) => {
  try {
    const shipment = await shipmentService.updateStatus(req.params.id, req.body.status, req.userRole)
    res.json(shipment)
  } catch (err) {
    next(err)
  }
}

/**
 * Deletes a shipment.
 */
const deleteShipment = async (req, res, next) => {
  try {
    await shipmentService.deleteShipment(req.params.id, req.userId, req.userRole)
    res.json({ message: `Deleted ${req.params.id}` })
  } catch (err) {
    next(err)
  }
}

module.exports = { getShipments, getShipmentById, createShipment, updateStatus, deleteShipment }