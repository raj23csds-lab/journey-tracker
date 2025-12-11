<<<<<<< HEAD
# Metro Journey Tracker (MERN)

A complete MERN implementation inspired by https://github.com/raj23csds-lab/metro-journey-tracker. This project provides a full-stack web app to plan metro journeys, compute routes, estimate fares and times, and manage saved trips.

- Backend: Node.js, Express, MongoDB, JWT auth
- Frontend: React (Vite), TypeScript, Tailwind CSS

## Features
- Upload/seed metro network (stations + lines + edges)
- Shortest route by time or by number of interchanges using Dijkstra/A* like weighted graph
- Fare estimation based on distance brackets
- Real-time station search with autocomplete
- Save journeys to user account
- Public read-only mode

## Quickstart

Prereqs: Node 18+, npm, and MongoDB running locally (or a MongoDB Atlas URI).

1) Install
```
# from project root
cd server && npm install
cd ../client && npm install
```

2) Configure
```
# server/.env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/metro_journey
JWT_SECRET=change_me
CORS_ORIGIN=http://localhost:5173
```

3) Seed sample data (optional)
```
cd server
npm run seed
```

4) Run dev
```
# in two terminals
cd server && npm run dev
cd client && npm run dev
```

Open http://localhost:5173

## Scripts
- server: dev (nodemon), seed, build, start
- client: dev, build, preview

## Notes
This codebase includes a compact metro graph model and algorithms to compute journeys. You can replace datasets with a larger network easily by updating the JSON seeds.
=======
# journey-tracker
Full-stack project
>>>>>>> d43b6f5572d7eaec562e9594bcc980caaf161cc4
