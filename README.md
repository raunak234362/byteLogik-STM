# Student-Teacher Course Management System

A modern, full-stack web application for managing students, teachers, courses, and enrollments. Built with the MERN stack (MongoDB, Express.js, React, Node.js) and styled with Tailwind CSS.

## 🚀 Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB

## 🛠️ Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas connection string (or local MongoDB)

## 📦 Installation & Setup

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the server:
```bash
npm run start
```
The server will run on `http://localhost:5000`.

### 2. Database Seeding (Optional)

This project includes a seed script to populate your database with sample data (Students, Teachers, and Courses).

**⚠️ Warning:** Running this script will **delete all existing data** in your database before inserting the new sample data.

To run the seed script:
```bash
cd backend
npm run seed
```
You should see output confirming that Teachers, Students, and Courses have been seeded.

### 3. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `frontend` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173` (or similar).

## ✨ Features

- **Dashboard:** Modern landing page with feature highlights.
- **Students:** Full CRUD (Create, Read, Update, Delete) operations for student records.
- **Teachers:** Manage faculty members and departments with full CRUD support.
- **Courses:** Create and manage courses, and assign teachers to them.
- **Enrollments:** Enroll students in courses and view enrollment details.
- **Responsive Design:** Fully responsive UI built with Tailwind CSS.

## 📂 Project Structure

```
bytelogik/
├── backend/           # Express.js API
│   ├── config/        # Database configuration
│   ├── controllers/   # Route logic
│   ├── models/        # Mongoose schemas
│   ├── routes/        # API routes
│   └── scripts/       # Seed script
└── frontend/          # React Application
    ├── src/
    │   ├── components/# Reusable components
    │   ├── pages/     # Page components
    │   ├── routes/    # Router configuration
    │   └── services/  # API service
    └── ...
```
