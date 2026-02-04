# MERN Stack Authentication App - Dockerized

This is a full-stack MERN (MongoDB, Express, React, Node.js) authentication application with Docker support.

## Features

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- HTTP-only cookie storage
- Dockerized application with docker-compose

## Project Structure

```
mern_stack_auth/
├── backend/               # Express.js backend
│   ├── Dockerfile
│   ├── server.js
│   ├── middleware/
│   ├── models/
│   └── routes/
├── frontend/              # React frontend (Vite)
│   ├── Dockerfile
│   ├── nginx.conf
│   └── src/
├── docker-compose.yml     # Docker orchestration
└── .env                   # Environment variables
```

## Prerequisites

- Docker installed on your system
- Docker Compose installed

## Quick Start

### Using Docker (Recommended)

1. Clone the repository and navigate to the project directory:
   ```bash
   cd mern_stack_auth
   ```

2. Build and start the containers:
   ```bash
   docker compose up -d --build
   ```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

4. Stop the containers:
   ```bash
   docker compose down
   ```

5. To remove volumes (database data):
   ```bash
   docker compose down -v
   ```

### Manual Setup (Without Docker)

#### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Make sure MongoDB is running on `mongodb://127.0.0.1:27017`

4. Start the backend server:
   ```bash
   node server.js
   ```

#### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Access the app at http://localhost:5173

## Environment Variables

The application uses environment variables defined in `.env`:

- `JWT_SECRET` - Secret key for JWT tokens
- `MONGODB_URI` - MongoDB connection string
- `PORT` - Backend server port (default: 5000)
- `CORS_ORIGIN` - Allowed CORS origin (default: http://localhost:3000)

## API Endpoints

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token
- `GET /api/auth/verify` - Verify authentication status

## Docker Services

The docker-compose setup includes three services:

1. **MongoDB** - Database service
   - Port: 27017
   - Volume: `mongodb_data` for persistence

2. **Backend** - Node.js/Express API
   - Port: 5000
   - Connects to MongoDB

3. **Frontend** - React app served with Nginx
   - Port: 3000 (mapped to container port 80)
   - Proxies API requests to backend

## Development Notes

- Frontend is built with Vite and served using Nginx in production
- Backend uses Express.js with JWT authentication
- MongoDB stores user data with hashed passwords (bcrypt)
- API requests from frontend are proxied through Nginx to avoid CORS issues

## Testing the Application

1. Navigate to http://localhost:3000
2. Click "Sign Up" to create a new account
3. Fill in username, email, and password (password must be 8-30 characters)
4. After successful signup, you'll be redirected to login
5. Login with your credentials
6. You should see the home page with your username

## Troubleshooting

### Docker Issues

If you encounter Docker issues:

1. Make sure Docker daemon is running:
   ```bash
   sudo systemctl start docker
   ```

2. Check if containers are running:
   ```bash
   docker ps
   ```

3. View container logs:
   ```bash
   docker compose logs -f
   ```

4. Rebuild containers:
   ```bash
   docker compose up -d --build --force-recreate
   ```

### Connection Issues

- Ensure all ports (3000, 5000, 27017) are available
- Check if MongoDB is accessible
- Verify environment variables are set correctly

## License

MIT
