# Hotel Room Booking Management System

A REST API-based Hotel Room Booking Management System developed using Node.js, Express.js, MongoDB and Mongoose.

## Project Overview

This project helps hotel administrators manage hotel rooms, customer information and room bookings through REST APIs.

It supports CRUD operations, booking validation, database relationships and error handling.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- Git & GitHub
- Nodemon

## Project Structure

```text
Hotel-Room-Booking/
│
├── config/
│   └── db.js
│
├── models/
│   ├── Room.js
│   ├── Customer.js
│   └── Booking.js
│
├── controllers/
│   ├── roomController.js
│   ├── customerController.js
│   └── bookingController.js
│
├── routes/
│   ├── roomRoutes.js
│   ├── customerRoutes.js
│   └── bookingRoutes.js
│
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md
```

## Modules

### Module 1: Room Management

Manages hotel room information.

**Fields:**
- roomNumber
- roomType
- pricePerNight
- capacity
- amenities
- status
- createdAt

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/rooms` | Create a room |
| GET | `/api/rooms` | Get all rooms |
| GET | `/api/rooms/:id` | Get room by ID |
| PUT | `/api/rooms/:id` | Update room |
| DELETE | `/api/rooms/:id` | Delete room |

### Module 2: Customer Management

Manages customer registration and information.

**Fields:**
- customerName
- email
- phone
- address
- idProofType
- createdAt

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/customers` | Register customer |
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/:id` | Get customer by ID |
| PUT | `/api/customers/:id` | Update customer |
| DELETE | `/api/customers/:id` | Delete customer |

### Module 3: Booking Management

Manages room reservations and cancellations.

**Fields:**
- customerId
- roomId
- checkInDate
- checkOutDate
- numberOfGuests
- totalAmount
- bookingStatus
- bookingDate

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/:id` | Get booking by ID |
| GET | `/api/bookings/customer/:customerId` | Get customer bookings |
| PUT | `/api/bookings/:id/cancel` | Cancel booking |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/akashagrawal154/FSD-MT-2_CSE11_2500320100120.git
```

### 2. Open Project Folder

```bash
cd Hotel-Room-Booking
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
```

Replace the MongoDB URI with your actual MongoDB connection string.

### 5. Start Development Server

```bash
npm run dev
```

### 6. Open API

```text
http://localhost:5000
```

## API Testing

Use Postman to test all REST API endpoints.

Base URL:

```text
http://localhost:5000
```

## Features

- Room management using CRUD operations.
- Customer registration and management.
- Room booking and cancellation.
- MongoDB database integration.
- Mongoose ObjectId relationships.
- Booking date validation.
- Room availability and capacity validation.
- Automatic booking amount calculation.
- Error handling.

## Developer

**Project:** Hotel Room Booking Management System

**Technology:** Node.js, Express.js and MongoDB

**Purpose:** FSD Workshop-1 – Mid Term Assessment 2 (Set 2)

