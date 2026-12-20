# Annadata – Food Donation & Community Support

Annadata is a web application that connects food donors with NGOs. Donors can list surplus or available food, and NGOs can review donations and coordinate pickups. The project aims to reduce food waste and help deliver food to communities in need.

## Features

- **Donor and NGO accounts:** Sign up and log in using a selected account role.
- **Food donation management:** Donors can post food donations with a name, quantity, unit, pickup address, and phone number.
- **Donation status tracking:** Track donations through statuses such as `Pending`, `Accepted`, `Received`, and `Rejected`.
- **NGO dashboard:** NGOs can review pending donations, accept or reject requests, and mark pickups as received.
- **Profile management:** Update basic account and contact details.
- **Responsive web interface:** React-based frontend styled with Tailwind CSS.

## Tech Stack

- **Frontend:** React, Vite, React Router, Tailwind CSS, Axios, Framer Motion
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** bcryptjs password hashing and JSON Web Tokens (JWT)
- **Deployment:** GitHub Pages workflow for the frontend; Render configuration for the backend

## Project Structure

```text
.
├── backend/                 # Express API, MongoDB models, and seed script
├── frontend/                # React + Vite web application
├── .github/workflows/       # GitHub Pages deployment workflow
└── render.yaml              # Render backend service configuration
```

## Local Development

### Requirements

- Node.js 20 or later and npm
- A MongoDB instance (local MongoDB or MongoDB Atlas)

### 1. Configure and run the backend

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```env
MONGO_URI=mongodb://localhost:27017/annadata
JWT_SECRET=replace-with-a-long-random-secret
PORT=5005
```

Start MongoDB, then run the backend:

```bash
npm start
```

The API will run at `http://localhost:5005`. Check its health at `http://localhost:5005/health`.

### 2. Configure and run the frontend

In a new terminal:

```bash
cd frontend
npm install
```

Create a `frontend/.env.local` file and set the backend URL:

```env
VITE_API_URL=http://localhost:5005
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

> `VITE_API_URL` is used when building the frontend. Set only the public API URL here; frontend environment variables must not contain secrets.

## Deployment

- **Frontend:** The repository's GitHub Actions workflow builds and deploys to GitHub Pages when changes are pushed to `main`. In the repository settings, go to **Secrets and variables → Actions → Variables** and add a repository variable named `VITE_API_URL` containing the deployed backend's public URL.
- **Backend:** `render.yaml` configures a Render web service. Set `MONGO_URI` in Render and use a secure, unique `JWT_SECRET` (the Render configuration is set to generate one).

Before deploying, verify that the GitHub Pages configuration and backend CORS/API URL settings match your deployment domains.

## Backend API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a donor or NGO account |
| `POST` | `/api/auth/login` | Log in and receive a JWT |
| `GET` | `/api/users/role/ngo` | List NGO accounts |
| `GET` | `/api/donations` | List donations |
| `POST` | `/api/donations` | Create a food donation |
| `PUT` / `DELETE` | `/api/donations/:id` | Update or delete a donation |
| `PATCH` | `/api/donations/:id/accept` | Accept a donation |
| `PATCH` | `/api/donations/:id/reject` | Reject a donation |
| `PATCH` | `/api/donations/:id/receive` | Mark a donation as received |
| `GET` | `/health` | Check backend/database health |

## Contributing

Issues and pull requests are welcome. Please describe your changes clearly and verify the frontend build locally with `cd frontend && npm run build`.
