require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const authRoutes = require('./routes/auth.routes')
const shipmentRoutes = require('./routes/shipment.routes')
const userRoutes = require('./routes/user.routes')
const errorHandler = require('./middlewares/error.middleware')

const app = express()

app.use(cors())
app.use(express.json())

const mongoUrl = process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/logitrack'

mongoose.connect(mongoUrl)
.then(() => console.log('--- DATABASE CONNECTED ---'))
.catch(err => console.log('DATABASE ERROR:', err))

app.get('/', (req, res) => res.json({ message: 'LogiTrack Backend running' }))
app.get('/api/status', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }))
app.get('/api/ping', (req, res) => res.json({ pong: 'active' }))

app.use('/api/auth', authRoutes)
app.use('/api/shipments', shipmentRoutes)
app.use('/api/users', userRoutes)

app.use(errorHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

module.exports = app