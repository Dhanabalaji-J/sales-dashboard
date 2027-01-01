# Sales Dashboard

A full-stack sales management and analytics dashboard for recording sales activity and viewing business performance through charts and summaries.

<p align="center">
  <img src="https://raw.githubusercontent.com/Dhanabalaji-J/sales-dashboard/main/client/src/assets/hero.png" alt="Sales Dashboard project visual" width="760" />
</p>

<p align="center">
  <a href="https://sales-dashboard-chi-bay.vercel.app/login">Live application</a> ·
  <a href="https://github.com/Dhanabalaji-J/sales-dashboard">Source code</a>
</p>

## Features

- User registration and login with JWT-based authentication.
- Google OAuth sign-in.
- Protected dashboard routes.
- Sales records management and sales overview.
- Analytics and chart-based data visualisation.
- Profile management, password changes and user preferences.
- Notification settings.
- Light/dark theme preference stored in the browser.
- MongoDB persistence through Mongoose.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, React Router |
| UI and charts | CSS, Recharts, Chart.js, React Chart.js 2, Lucide React |
| API client | Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs, Passport, Google OAuth 2.0 |

## Repository structure

```text
sales-dashboard/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Dashboard, sales, analytics and layout
│       ├── pages/          # Login, register, profile and settings
│       └── services/       # API client
└── server/                 # Express API
    ├── config/             # MongoDB and Passport configuration
    ├── controllers/        # Request handlers
    ├── middleware/         # Authentication middleware
    ├── models/             # Mongoose models
    └── routes/             # API routes
```

## Local setup

**Prerequisites:** Node.js, npm and a MongoDB database.

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env` and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
SESSION_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

Start the API:

```bash
npm start
```

Google OAuth requires valid credentials and a callback URL registered in the Google Cloud OAuth client. Do not commit the `.env` file.

### 2. Frontend

Open another terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite.

## API overview

The backend mounts these route groups under `/api`:

- `/auth` — registration, login, Google OAuth, profile, password, preferences and notifications.
- `/dashboard` — dashboard data.
- `/sales` — sales operations.
- `/analytics` — analytics data.
- `/health` — API and MongoDB connection status.

Protected API requests use a bearer token. The frontend Axios client is configured to send credentials and attach the saved token.

## Deployment

- Frontend: [Vercel](https://sales-dashboard-chi-bay.vercel.app/login)
- Backend: configure a Node service with `server` as its root directory and `npm start` as its start command.
- Set production environment variables in the hosting provider; never place backend secrets in frontend variables.

## Author

Dhanabalaji J
