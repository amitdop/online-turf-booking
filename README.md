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
- A MongoDB instance, local or hosted

## Setup Instructions

### 1. Install dependencies and configure

From the project root, install both applications' dependencies:
```bash
npm run setup
```

Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` and a private
`JWT_SECRET`. The default MongoDB URI is for a MongoDB server running on this
machine. If using Atlas, use the connection URI from your own Atlas project and
allow the backend host's outbound IP in Atlas Network Access.

### 2. Run locally

Start the backend and Vite frontend together:
```bash
npm run dev
```

Vite runs at `http://localhost:5173` and proxies `/api` and `/uploads` to the
backend on port 5000. Set `API_PROXY_TARGET` if the backend is running elsewhere.
Set `PORT` in `backend/.env` to change the backend port.

### 3. Production build and start

Build the frontend, then start the backend, which serves both the API and the
built frontend from one origin:
```bash
npm run build
npm start
```

Set `NODE_ENV=production`, `MONGO_URI`, and `JWT_SECRET` in the deployment
environment. `PORT` is optional and defaults to 5000. A production build is
required before starting in production mode. The production frontend uses the
same-origin `/api` path.

### Sample data

Run the seeder from the project root when desired:
```bash
npm run seed
```
The seeder can be run repeatedly; it updates the sample users and Nashik turf
records without deleting other users or turfs.

## Test Accounts
After running `npm run seed`, you can use these accounts to log in:
- **Admin**: admin@example.com / password123
- **Owner**: owner@example.com / password123
- **User**: user@example.com / password123

## Tech Stack
- **Frontend**: React.js 19, Vite, Tailwind CSS 4, Redux Toolkit, React Router DOM v7, React Hook Form, Yup, Lucide React, Axios, React Hot Toast.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JSON Web Tokens (JWT), bcryptjs.
