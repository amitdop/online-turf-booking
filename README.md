# Online Turf Booking System (MERN Stack)

A complete, production-ready full-stack web application for booking sports turfs. Built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS.

## Features Included

- **User Flow**: Registration, Login, Browsing Turfs, Searching by City/Sport, Viewing Turf Details, and a complete Booking flow with Razorpay dummy integration.
- **Admin/Owner Layouts**: Foundation for Admin and Owner Dashboards with a responsive Sidebar.
- **Modern UI**: Built with Tailwind CSS v4 featuring a custom light theme palette, glassmorphism UI elements, hover effects, and fully responsive design.
- **State Management**: Redux Toolkit for global Authentication state.
- **Secure Backend**: JWT authentication, hashed passwords (bcrypt), protected API routes, and Mongoose schemas.
- **Dummy Data Seeding**: Quick database population for testing.

## Prerequisites
- Node.js (v18 or higher)
- MongoDB running locally (or modify `MONGO_URI` in `backend/.env` for MongoDB Atlas)

## Setup Instructions

### 1. Database Setup
Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017` or update the `MONGO_URI` in `backend/.env`.

### 2. Backend Setup
Navigate to the backend folder, install dependencies, and seed the database.
```bash
cd backend
npm install
npm run seed  # Imports dummy users and turfs
npm run dev   # Starts the Express server on port 5000
```
*Note: The backend will be running at `http://localhost:5000`.*

### 3. Frontend Setup
Open a new terminal, navigate to the frontend folder, install dependencies, and start Vite.
```bash
cd frontend
npm install
npm run dev
```
*Note: The frontend will be running at `http://localhost:5173`.*

## Test Accounts
After running `npm run seed`, you can use these accounts to log in:
- **Admin**: admin@example.com / password123
- **Owner**: owner@example.com / password123
- **User**: user@example.com / password123

## Tech Stack
- **Frontend**: React.js 19, Vite, Tailwind CSS 4, Redux Toolkit, React Router DOM v7, React Hook Form, Yup, Lucide React, Axios, React Hot Toast.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JSON Web Tokens (JWT), bcryptjs.
