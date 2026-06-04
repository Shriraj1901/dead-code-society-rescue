# 🚚 LogiTrack API v1.0.0-beta-final

Welcome to the **LogiTrack** backend! This is the core API for our internal shipment tracking system. Built with Node.js and MongoDB to be fast and lightweight. 🚀

## 📦 What is LogiTrack?
LogiTrack helps our logistics team manage shipments across the globe. It handles everything from user registration to real-time status updates and shipment management.

## 🛠 Features
- 🔐 **Secure Auth**: Token-based authentication for all users.
- 👤 **User Profiles**: Manage your account and roles.
- 📦 **Shipment Tracking**: Create and track shipments with ease.
- 🚫 **Role Management**: Admin-only routes for status changes.

## 🚀 Getting Started
Setting up the project is a breeze:

### 1. Installation
Clone the repo and install the dependencies:
```bash
npm install
```

### 2. Start the Engine
Run the development server:
```bash
npm run dev
```
Or start in production:
```bash
npm start
```

## 📝 API Endpoints
The following routes are available (all under `/api`):

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Create a new account |
| POST | `/login` | Get your token |
| GET | `/shipments` | View your shipments |
| POST | `/shipments` | Create new shipment |
| PATCH | `/shipments/:id/status` | Update status (Admin) |

## 🚧 TODO List
We have some big plans for future updates:
- ✅ Improve database performance
- 📧 Add automated email alerts
- 🧪 Add unit tests for all routes
- 🛡️ Add more robust validation
- 📊 Dashboard frontend integration

---
### 🛠 Author
*Created with ❤️ by Senior Junior Developer*

##### 
**Note**: Please check with the lead developer if you have issues with the database connection.


# LogiTrack — Shipment Tracking Backend

> REST API for tracking shipments built with Node.js, Express, and MongoDB.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js 20 |
| Framework | Express 4 |
| Database | MongoDB + Mongoose 7 |
| Auth | JWT (jsonwebtoken) |
| Validation | Joi |
| Hashing | bcrypt (12 rounds) |

## Quick Start

# 1. Clone and install
git clone https://github.com/your-org/dead-code-society-rescue.git
cd dead-code-society-rescue
npm install

# 2. Set up environment
cp .env.example .env
# Fill in DATABASE_URL and JWT_SECRET

# 3. Start MongoDB
mongod --dbpath C:\data\db

# 4. Start the dev server
npm run dev

## Environment Variables

| Variable | Example | Required | Description |
|----------|---------|----------|-------------|
| PORT | 3000 | Yes | Server port |
| DATABASE_URL | mongodb://127.0.0.1:27017/logitrack | Yes | MongoDB connection string |
| JWT_SECRET | some-long-random-string | Yes | Must be min 32 chars |
| NODE_ENV | development | Yes | development or production |

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register new user |
| POST | /api/auth/login | No | Login, receive JWT |
| GET | /api/users/profile | Yes | Get current user profile |
| GET | /api/shipments | Yes | List my shipments |
| POST | /api/shipments | Yes | Create shipment |
| GET | /api/shipments/:id | Yes | Get single shipment |
| PATCH | /api/shipments/:id/status | Yes | Update shipment status |
| DELETE | /api/shipments/:id | Yes | Delete shipment |

## Architecture

```
Request
  └─► Router (src/routes/)
        └─► Controller (src/controllers/)
              └─► Service (src/services/)
                    └─► Model (src/models/)
                          └─► MongoDB
```