# Employee Management System

A MERN application where an admin can manage employee records through a responsive dashboard.

**Live demo:** https://bmdu-ems-my6v.vercel.app/

## Features

- Add, view, update and delete employees
- Employee table with a details view
- Search and Active/Inactive status filter
- Input validation and API error handling
- Loading states
- Responsive layout

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Hosting | Vercel, MongoDB Atlas |

## Project Structure

```
.
├── client/    # React frontend
├── server/    # Express REST API
└── README.md
```

## Prerequisites

- Node.js (LTS version) and npm
- Git
- MongoDB installed locally, or a MongoDB Atlas cluster

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

### 2. Start the backend

```bash
cd server
npm install
```

Create `server/.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employee_db
CLIENT_URL=http://localhost:5173
```

```bash
npm run dev
```

The API runs at `http://localhost:5000`. If there is no `dev` script, use `npm start`.

### 3. Start the frontend

Open a second terminal in the project folder:

```bash
cd client
npm install
```

Create `client/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/employees` | Add an employee |
| GET | `/api/employees` | Get all employees (`?search=`, `?status=`) |
| GET | `/api/employees/:id` | Get one employee |
| PUT | `/api/employees/:id` | Update an employee |
| DELETE | `/api/employees/:id` | Delete an employee |

## Employee Schema

| Field | Description |
|---|---|
| `name` | Employee name |
| `email` | Unique email address |
| `phone` | 10-digit phone number |
| `department` | Department |
| `designation` | Job title |
| `joiningDate` | Date of joining |
| `status` | `Active` (default) or `Inactive` |

## Deployment (Vercel)

The frontend and backend are deployed as two Vercel projects from the same repository.

| Project | Root Directory | Environment Variables |
|---|---|---|
| Backend | `server` | `MONGO_URI`, `CLIENT_URL` |
| Frontend | `client` | `VITE_API_URL` |

1. In MongoDB Atlas, create a database user and allow access from `0.0.0.0/0`.
2. Deploy the backend with `MONGO_URI`.
3. Deploy the frontend with `VITE_API_URL=https://YOUR-BACKEND.vercel.app/api`.
4. Add `CLIENT_URL=https://bmdu-ems-my6v.vercel.app` to the backend (no trailing slash) and redeploy it.

## Troubleshooting

| Problem | Check |
|---|---|
| CORS error | `CLIENT_URL` matches the frontend address exactly |
| Server or database error | `MONGO_URI` and Atlas network access |
| Frontend calls `localhost` | `VITE_API_URL` is set, then redeploy the frontend |
| 404 on page refresh | `client/vercel.json` has the rewrite to `index.html` |
