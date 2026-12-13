# E-Charge Hub

> [!IMPORTANT]
> **Project Status — Discontinued / No Longer Hosted:**
> E-Charge Hub's hosted web application and backend API have been permanently shut down (`https://e-charge-hub.vercel.app` and `https://e-charge-hub.onrender.com` are offline). This repository is maintained with updated dependencies (`Mongoose 9`, patched `Vite 6`, updated TypeScript tooling) and Node.js engine alignment for local reference only.

Full-stack electric vehicle charging station management and discovery platform built with Vue 3, TypeScript, Pinia, Leaflet, Express 5, and MongoDB. Users can browse charging stations on interactive OpenStreetMap layers, search locations via Nominatim, filter by connector and power output, and manage stations they own.

---

## Table of Contents

- [Architecture](#architecture)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Configuration and Environment Variables](#configuration-and-environment-variables)
- [Build and Run Locally](#build-and-run-locally)
- [API Reference](#api-reference)
- [Screenshots](#screenshots)
- [License](#license)

---

## Architecture

E-Charge Hub splits a Vue 3 Composition API single-page application (`frontend/`) from an Express 5 + Mongoose REST API (`backend/`). Authenticated session state uses HTTP-only `token` JWT cookies validated on protected station and user endpoints.

```mermaid
flowchart LR
    Browser["Vue 3 + Pinia + Leaflet SPA (frontend/)"] -->|"Axios + HTTP-Only JWT Cookie (/api/*)"| Express["Express 5 API (backend/)"]
    Express -->|"CORS + protect Middleware"| Controllers["Auth & ChargingStation Controllers"]
    Controllers -->|"Mongoose ODM"| Mongo[("MongoDB")]
    Browser -->|"Nominatim + OSM Tiles"| OSM["OpenStreetMap Services"]
```

---

## Features

- **Interactive Map Explorer**: Renders OpenStreetMap tiles via Leaflet (`@vue-leaflet/vue-leaflet`) with color-coded station markers (`Active`, `Maintenance`, `Inactive`), Nominatim place autocomplete, and geolocation centering.
- **Station CRUD and Ownership Guards**: Create, update, filter (`search`, `status`, `powerOutput`, `connectorType`, coordinate bounds), paginate, and delete charging stations with owner-scoped authorization checks.
- **Authenticated User Dashboard**: View account metrics and manage personally created charging stations from `/profile`.

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| Frontend (`frontend/`) | Vue 3.5, TypeScript 5.8, Vite 6, Pinia 3, Vue Router 4, Axios, Leaflet (`@vue-leaflet/vue-leaflet`), Lucide Vue Next, `vue3-toastify` |
| Backend (`backend/`) | Node.js, Express 5, TypeScript 5.9, Mongoose 9, `jsonwebtoken`, `bcryptjs`, `cookie-parser`, `cors`, `dotenv` |

---

## Prerequisites

- **Node.js**: Version `20.0.0` or higher (`engines.node >= 20.0.0`).
- **npm**: Version `10+`.
- **MongoDB**: Local MongoDB server or MongoDB Atlas cluster.

---

## Configuration and Environment Variables

Copy the example templates before running locally:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

### Backend Environment (`backend/.env`)

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `NODE_ENV` | Optional | `development` | Runtime environment (`development` or `production`). |
| `PORT` | Optional | `5000` | Express server port. |
| `MONGODB_URI` | Yes | - | MongoDB connection string. |
| `JWT_SECRET` | Yes | - | Secret for signing and verifying JWT cookies. |
| `CLIENT_URL` | Optional | `http://localhost:5173` | Allowed CORS frontend origin. |
| `SERVER_URL` | Optional | `""` | Optional public URL for production keep-alive ping. |

### Frontend Environment (`frontend/.env.local`)

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `VITE_API_URL` | Optional | `http://localhost:5000/api` | Backend `/api` base URL. |
| `VITE_CLIENT_URL` | Optional | `window.location.origin` | Optional canonical frontend origin. |

---

## Build and Run Locally

```bash
# Backend install & build
cd backend
npm install
npm run build

# Frontend install, type-check & build
cd ../frontend
npm install
npm run build
```

Run locally in development mode:

```bash
# Terminal 1 (Backend on http://localhost:5000)
cd backend
npm run dev

# Terminal 2 (Frontend on http://localhost:5173)
cd frontend
npm run dev
```

---

## API Reference

### Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Registers a user and issues an HTTP-only `token` cookie. |
| `POST` | `/api/auth/login` | Public | Authenticates user credentials and sets `token` cookie. |
| `GET` | `/api/auth/me` | `protect` | Returns authenticated user (`id`, `name`, `email`). |
| `POST` | `/api/auth/logout` | `protect` | Clears `token` cookie. |

### Charging Stations (`/api/charging-stations`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/charging-stations` | `protect` | Lists paginated stations filtered by search, status, power, connector, owner, or coordinates. |
| `GET` | `/api/charging-stations/:id` | `protect` | Retrieves a single station by ID. |
| `POST` | `/api/charging-stations` | `protect` | Creates a new charging station owned by the authenticated user. |
| `PUT` | `/api/charging-stations/:id` | `protect` + owner | Updates a charging station owned by the authenticated user. |
| `DELETE` | `/api/charging-stations/:id` | `protect` + owner | Deletes a charging station owned by the authenticated user. |
| `POST` | `/api/charging-stations/seed` | Public | Seeds sample charging stations in local development. |

---

## Screenshots

<table>
  <tr>
    <td align="center">
      <a href="docs/images/home.png"><img src="docs/images/home.png" width="420" alt="Landing Page" /></a><br />
      <strong>Landing Page</strong>
    </td>
    <td align="center">
      <a href="docs/images/stations.png"><img src="docs/images/stations.png" width="420" alt="Interactive Station Map Explorer" /></a><br />
      <strong>Interactive Station Map</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="docs/images/station-create.png"><img src="docs/images/station-create.png" width="420" alt="Create Charging Station Map Picker" /></a><br />
      <strong>Create Charging Station</strong>
    </td>
    <td align="center">
      <a href="docs/images/profile.png"><img src="docs/images/profile.png" width="420" alt="User Profile and Owned Stations" /></a><br />
      <strong>Profile &amp; Owned Stations</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="docs/images/login.png"><img src="docs/images/login.png" width="420" alt="Login Screen" /></a><br />
      <strong>Login</strong>
    </td>
    <td align="center">
      <a href="docs/images/register.png"><img src="docs/images/register.png" width="420" alt="Registration Screen" /></a><br />
      <strong>Register</strong>
    </td>
  </tr>
</table>

| Screen | Asset Path | Description |
| :--- | :--- | :--- |
| Landing Page | [docs/images/home.png](docs/images/home.png) | Dark-mode hero section and platform metrics |
| Station Explorer | [docs/images/stations.png](docs/images/stations.png) | Leaflet OpenStreetMap explorer with status/power/connector filters |
| Create Station | [docs/images/station-create.png](docs/images/station-create.png) | Interactive map coordinate picker and station form |
| User Profile | [docs/images/profile.png](docs/images/profile.png) | Personal station count summary and station management cards |
| Login | [docs/images/login.png](docs/images/login.png) | User login view |
| Register | [docs/images/register.png](docs/images/register.png) | Account creation view |

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for full terms. Maintained by [Devendra Suryavanshi](https://github.com/itsdewendra).
