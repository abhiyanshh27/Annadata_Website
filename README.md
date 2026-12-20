# Annadata – Food Donation & Community Support

Annadata ek web application hai jo food donors aur NGOs ko connect karne mein madad karta hai. Donors bacha hua ya donate kiya ja sakne wala food list kar sakte hain, aur NGOs available donations dekhkar pickup coordinate kar sakte hain. Iska uddeshya food waste kam karna aur zaruratmand communities tak food pahunchana hai.

## Features

- **Donor aur NGO accounts:** Role ke hisaab se signup/login.
- **Food donation management:** Donors food ka naam, quantity, unit, pickup address aur phone number ke saath donation post kar sakte hain.
- **Donation status tracking:** Donations `Pending`, `Accepted`, `Received` ya `Rejected` jaise statuses ke saath track hote hain.
- **NGO dashboard:** NGOs pending donations dekh sakte hain, requests accept/reject kar sakte hain aur pickup ke baad received mark kar sakte hain.
- **Profile management:** Account ki basic contact details update kar sakte hain.
- **Responsive web interface:** React-based frontend with Tailwind CSS styling.

## Tech Stack

- **Frontend:** React, Vite, React Router, Tailwind CSS, Axios, Framer Motion
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** bcryptjs password hashing and JSON Web Tokens (JWT)
- **Deployment:** Frontend GitHub Pages workflow; backend Render configuration

## Project Structure

```text
.
├── backend/                 # Express API, MongoDB models and seed script
├── frontend/                # React + Vite web application
├── .github/workflows/       # GitHub Pages deployment workflow
└── render.yaml              # Render backend service configuration
```

## Local Development

### Requirements

- Node.js 20 or later and npm
- MongoDB instance (local MongoDB or MongoDB Atlas)

### 1. Configure and run the backend

```bash
cd backend
npm install
```

`backend/.env` file banayein:

```env
MONGO_URI=mongodb://localhost:27017/annadata
JWT_SECRET=replace-with-a-long-random-secret
PORT=5005
```

MongoDB service start karke backend chalayein:

```bash
npm start
```

API `http://localhost:5005` par chalegi. Health check ke liye `http://localhost:5005/health` kholen.

### 2. Configure and run the frontend

Naye terminal mein:

```bash
cd frontend
npm install
```

`frontend/.env.local` file mein backend URL dein:

```env
VITE_API_URL=http://localhost:5005
```

Vite development server chalayein:

```bash
npm run dev
```

Terminal mein dikhaya gaya local URL (aam taur par `http://localhost:5173`) browser mein kholen.

> `VITE_API_URL` frontend build ke samay use hota hai. Is variable mein sirf public API URL rakhein; frontend variables ko secret na samjhein.

## Deployment

- **Frontend:** Repository ka GitHub Actions workflow `main` branch par push hone par GitHub Pages build/deploy karta hai. Repository Settings → Secrets and variables → Actions → Variables mein `VITE_API_URL` naam ka repository variable set karein, jismein deployed backend ka public URL ho.
- **Backend:** `render.yaml` Render web service configure karta hai. Render par `MONGO_URI` set karein; `JWT_SECRET` ko secure, unique secret rakhein (Render config ise generate karne ke liye set hai).

Deployment se pehle GitHub Pages aur backend CORS/API URL settings ko apne deployment domains ke saath verify karein.

## Backend API Overview

| Method | Endpoint | Kaam |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Donor ya NGO account banana |
| `POST` | `/api/auth/login` | Login aur JWT token lena |
| `GET` | `/api/users/role/ngo` | NGO accounts list karna |
| `GET` | `/api/donations` | Donations list karna |
| `POST` | `/api/donations` | Nayi food donation banana |
| `PUT` / `DELETE` | `/api/donations/:id` | Donation update ya delete karna |
| `PATCH` | `/api/donations/:id/accept` | Donation accept karna |
| `PATCH` | `/api/donations/:id/reject` | Donation reject karna |
| `PATCH` | `/api/donations/:id/receive` | Donation received mark karna |
| `GET` | `/health` | Backend/database health status |

## Contributing

Issues aur pull requests ka swagat hai. Changes ke saath clear description dein aur local frontend build (`cd frontend && npm run build`) verify karein.
