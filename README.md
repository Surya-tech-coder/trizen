# Product Landing Page (MERN Internship Assignment)

This repository contains a frontend React app (`frontend-temp/`) and a Node.js + Express backend (`BACKEND/`). The backend connects to MongoDB and exposes simple product listing and search endpoints.

## Features
- Frontend: React product landing page with header search (autosuggest), hero, products grid, filters, responsive layout.
- Backend: `GET /products` and `GET /search?q=` (case-insensitive partial match, max 5 results).

## Quick start

1. Backend

- Install dependencies:

```powershell
cd BACKEND
npm install
```

- Create `.env` or set `MONGO_URI` environment variable to your MongoDB connection string. If not set, the backend will attempt `mongodb://127.0.0.1:27017/productsdb`.

- Seed sample products (optional):

```powershell
npm run seed
```

- Start backend:

```powershell
npm run dev
```

2. Frontend

```powershell
cd frontend-temp
npm install
npm start
```

The frontend is proxied to `http://localhost:5000` by default.

## Endpoints
- `GET /products` — returns products
- `GET /search?q=term` — returns up to 5 matching products by name (case-insensitive, partial)

## Notes
- Ensure MongoDB is running or provide a valid Atlas `MONGO_URI`.
- This is a minimal assignment setup — feel free to enhance styles, add pagination, or improve accessibility.
