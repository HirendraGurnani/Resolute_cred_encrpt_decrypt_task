# Student Registration System with Two-Level Encryption

A full-stack MERN application built using React, TypeScript, Node.js, Express, and MongoDB with a secure two-level encryption mechanism for student data management.

---

# Features

* Student Registration
* Student Login
* CRUD Operations

  * Create Student
  * Read Students
  * Update Student
  * Delete Student
* Protected Student List Access
* JWT-Based Authentication
* Automatic Logout After Self Account Deletion
* Route Protection
* Two-Level AES Encryption
* Password Hashing using bcrypt
* Redux Toolkit State Management
* Formik + Yup Form Validation
* TailwindCSS UI

---

# Tech Stack

## Frontend

* React
* TypeScript
* Redux Toolkit
* React Redux
* React Router DOM
* Axios
* Formik
* Yup
* TailwindCSS
* CryptoJS

---

## Backend

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* CryptoJS
* bcryptjs
* JSON Web Token (JWT)

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone https://github.com/HirendraGurnani/Resolute_cred_encrpt_decrypt_task.git
```

---

# Backend Setup

## Navigate to Backend Folder

```bash
cd server
```

---

## Install Dependencies

```bash
npm install
```

---

## Create `.env` File

Create a `.env` file inside the `server` folder and add:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/student-encryption-db

BACKEND_SECRET=your_backend_secret_key

FRONTEND_SECRET=your_frontend_secret_key

JWT_SECRET=your_super_secret_jwt_key
```

---

## Important Environment Variable Notes

* `JWT_SECRET` is required for JWT token generation and authentication.
* `BACKEND_SECRET` is used for backend AES encryption.
* `FRONTEND_SECRET` is used for frontend-to-backend encryption compatibility.
* `FRONTEND_SECRET` must match the frontend encryption secret exactly in the client env.
* Do not leave these values empty.

---

## Start Backend Server

```bash
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

---

# Frontend Setup

## Navigate to Frontend Folder

```bash
cd client
```

---

## Install Dependencies

```bash
npm install
```

---

## Create `.env` File

Create a `.env` file inside the `client` folder and add:

```env
VITE_API_URL=http://localhost:5000/api

VITE_FRONTEND_SECRET=your_frontend_secret_key
```

---

## Important Frontend Environment Note

`VITE_FRONTEND_SECRET` must exactly match the `FRONTEND_SECRET` value used in the backend `.env` file.

---

## Start Frontend

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# Authentication Flow

## Login Flow

1. User submits encrypted credentials
2. Backend decrypts credentials
3. Password is validated using bcrypt
4. JWT token is generated
5. Protected routes become accessible

---

## Protected Access

Without login:

* Student list cannot be viewed
* Protected routes are inaccessible

---

## Account Deletion

If a user deletes their own account:

* User session is terminated immediately
* JWT token is removed
* Access to protected routes is revoked

---

# API Routes

| Method | Route              | Description      |
| ------ | ------------------ | ---------------- |
| POST   | `/api/register`    | Register Student |
| POST   | `/api/login`       | Login Student    |
| GET    | `/api/students`    | Get All Students |
| PUT    | `/api/student/:id` | Update Student   |
| DELETE | `/api/student/:id` | Delete Student   |

---

# Encryption Flow

This project implements a secure two-level encryption system using AES encryption.

---

## Registration Flow

```txt
Frontend Form
→ Frontend AES Encryption
→ Backend Decryption
→ Backend AES Re-Encryption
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

# Field-Level Encryption

Each field is encrypted individually before database storage.

Encrypted fields include:

* Full Name
* Email
* Phone Number
* Date of Birth
* Gender
* Address
* Course Enrolled

The complete payload is not encrypted as a single object.

---

# Password Security

Passwords are:

* Encrypted on frontend during transmission
* Decrypted on backend
* Hashed using bcrypt before MongoDB storage

Plain-text passwords are never stored in the database.

---

# UI Features

* Responsive Design
* TailwindCSS Styling
* Redux Toolkit State Management
* Formik Form Handling
* Yup Validation
* Delete Confirmation Modal
* Loading States for API Actions
* Auto-clearing Success/Error Messages
* Smooth SPA Navigation
* Protected Student Dashboard
* Animated Validation Feedback

---

# Important Project Behaviors

* Student list is protected behind authentication.
* Users can only edit or delete their own account.
* Duplicate emails are allowed during update operations.
* Deleting your own account immediately logs the user out.
* MongoDB stores encrypted student data only.

---

# Sample Screenshots

## Registration Page

(Add Screenshot Here)

![Login Page Screenshot](C:\Users\ghire\Desktop\Resolute\screenshots\login_page.png)

---

## Login Page

![Registration Page Screenshot](C:\Users\ghire\Desktop\Resolute\screenshots\registration_page.png)

---

## Student Dashboard

![Student List Screenshot](C:\Users\ghire\Desktop\Resolute\screenshots\student_list.png)

---

# Future Improvements

* Token Expiry Handling
* Toast Notifications
* Pagination
* Search Functionality
* Profile Page

---

# Author

Hirendra Gurnani
