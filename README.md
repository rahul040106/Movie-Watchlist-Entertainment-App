# Movie Watchlist

A MERN stack entertainment app for adding movies, marking them watched or unwatched, searching, filtering, editing, and deleting records.

## Tech Stack

- React + Vite
- Axios
- Node.js + Express
- MongoDB Atlas + Mongoose
- CORS + dotenv

## Setup

```bash
npm run install-all
```

Create `server/.env` from `server/.env.example` and paste your MongoDB Atlas connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://rahulpatle2006:<db_password>@eticket.j5meblp.mongodb.net/movie-watchlist?retryWrites=true&w=majority&appName=eTicket
CLIENT_URL=http://localhost:5173
```

Run both frontend and backend:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## API Routes

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/movies` | List movies with optional `search` and `status` query params |
| POST | `/api/movies` | Add a movie |
| PUT | `/api/movies/:id` | Update movie details |
| PATCH | `/api/movies/:id/toggle` | Toggle watched/unwatched |
| DELETE | `/api/movies/:id` | Delete a movie |
