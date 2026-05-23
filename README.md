# Student Encryption System

A full-stack MERN application built using React, TypeScript, Node.js, Express, and MongoDB with a 2-level encryption mechanism for secure student data management.

---

# Features

- Student Registration
- Student Login
- CRUD Operations
  - Create Student
  - Read Students
  - Update Student
  - Delete Student
- 2-Level AES Encryption
- Password Hashing using bcrypt
- Redux Toolkit State Management
- Formik + Yup Form Validation
- TailwindCSS UI

---

# Tech Stack

## Frontend
- React
- TypeScript
- Redux Toolkit
- React Redux
- Axios
- Formik
- Yup
- TailwindCSS
- CryptoJS

## Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- CryptoJS
- bcryptjs

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone https://github.com/HirendraGurnani/Resolute_cred_encrpt_decrypt_task.git
```

---

# Backend Setup

## Navigate to Server

```bash
cd server
```

## Install Dependencies

```bash
npm install
```

## Create `.env`

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/student-encryption-db

BACKEND_SECRET=

FRONTEND_SECRET=
```

## Start Backend Server

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# Frontend Setup

## Navigate to Client

```bash
cd client
```

## Install Dependencies

```bash
npm install
```

## Create `.env`

```env
VITE_API_URL=http://localhost:5000/api

VITE_FRONTEND_SECRET=
```

## Start Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# API Routes

| Method |       Route        |    Description   |
|--------|--------------------|------------------|
| POST   | `/api/register`    | Register Student |
| POST   | `/api/login`       | Login Student    |
| GET    | `/api/students`    | Get All Students |
| PUT    | `/api/student/:id` | Update Student   |
| DELETE | `/api/student/:id` | Delete Student   |

---

# Encryption Flow

This project implements a 2-level encryption system using AES encryption.

---

## Registration Flow

```txt
Frontend Form
→ Frontend AES Encryption
→ Backend Decryption
→ Backend AES Encryption
→ MongoDB Storage
```

---

## Fetch Flow

```txt
MongoDB
→ Backend AES Decryption
→ Backend AES Re-Encryption
→ Frontend AES Decryption
→ UI Rendering
```

---

# Password Security

Passwords are:
- Encrypted on frontend during transmission
- Decrypted on backend
- Hashed using bcrypt before MongoDB storage

Plain-text passwords are never stored in the database.

---

# UI Features

- Responsive Design
- TailwindCSS Styling
- Redux State Management
- Formik Form Handling
- Yup Validation
- Delete Confirmation Modal
- Success/Error Notifications
- Smooth Scroll Navigation

---

# Sample Screenshots

## Registration Page
(Add Screenshot Here)

---

## Login Page
(Add Screenshot Here)

---

## Student List
(Add Screenshot Here)

---

# Author

Hirendra Gurnani

---

# Notes

- MongoDB stores encrypted student data only.
- Frontend and backend use different encryption stages.
- Frontend decryption happens only after backend re-encrypts response data.