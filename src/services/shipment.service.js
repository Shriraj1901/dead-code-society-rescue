const Shipment = require('../models/Shipment.model')
const { NotFoundError, UnauthorizedError } = require('../utils/errors.util')

/**
 * Returns all shipments for a user, with user details populated.
 * @param {string} userId
 * @returns {Promise<Array>}
 */
const getShipments = async (userId) => {
  return Shipment.find({ userId }).populate('userId', 'name email')
}

/**
 * Returns a single shipment by ID.
 * @param {string} id - Shipment ID
 * @param {string} userId - Requesting user ID
 * @param {string} userRole - Requesting user role
 * @returns {Promise<Object>}
 * @throws {NotFoundError} If shipment not found
 * @throws {UnauthorizedError} If user has no access
 */
const getShipmentById = async (id, userId, userRole) => {
  const shipment = await Shipment.findById(id)
  if (!shipment) throw new NotFoundError('Shipment not found')
  if (shipment.userId.toString() !== userId && userRole !== 'admin') {
    throw new UnauthorizedError('No access to this shipment')
  }
  return shipment
}

/**
 * Creates a new shipment.
 * @param {Object} data - Shipment data
 * @param {string} userId - Owner user ID
 * @returns {Promise<Object>} Created shipment
 */
const createShipment = async (data, userId) => {
  const trackingId = `SHIP-${Date.now()}-${Math.floor(Math.random() * 100)}`
  return Shipment.create({ ...data, trackingId, userId, status: 'pending' })
}

/**
 * Updates shipment status.
 * @param {string} id - Shipment ID
 * @param {string} status - New status
 * @param {string} userRole - Requesting user role
 * @returns {Promise<Object>} Updated shipment
 * @throws {UnauthorizedError} If non-admin tries to set delivered
 */
const updateStatus = async (id, status, userRole) => {
  if (status === 'delivered' && userRole !== 'admin') {
    throw new UnauthorizedError('Only admins can mark as delivered')
  }
  return Shipment.findByIdAndUpdate(id, { status }, { new: true })
}

/**
 * Deletes a shipment by ID.
 * @param {string} id - Shipment ID
 * @param {string} userId - Requesting user ID
 * @param {string} userRole - Requesting user role
 * @returns {Promise<void>}
 * @throws {NotFoundError} If shipment not found
 * @throws {UnauthorizedError} If user has no access
 */
const deleteShipment = async (id, userId, userRole) => {
  const shipment = await Shipment.findById(id)
  if (!shipment) throw new NotFoundError('Shipment not found')
  if (shipment.userId.toString() !== userId && userRole !== 'admin') {
    throw new UnauthorizedError('No access to delete this shipment')
  }
  await Shipment.findByIdAndDelete(id)
}

module.exports = { getShipments, getShipmentById, createShipment, updateStatus, deleteShipment }