# MERN Dark Web (Frontend scaffold)

This repository contains a React frontend scaffold for a MERN-style project described in `decrption.txt`.

Quick start:

```bash
npm install
npm start
```

Notes:

Backend
-------

A minimal Express backend has been added under `backend/` to serve the static JSON data in `public/data`.

Start the backend (from the project root):

```bash
cd "d:/Mern Final Project/backend"
npm install
npm run start
```

Or use the root npm scripts:

```bash
npm run start:backend    # Runs node backend/server.js
npm run dev:backend      # Runs nodemon backend/server.js (if installed)
```

API endpoints:

- `GET /api/products` — returns `public/data/products.json`
- `GET /api/categories` — returns `public/data/categories.json`
