# Setup Instructions
## Frontend
1. `cd frontend`
2. `npm install`
3. Create a `.env` file based on `.env.example` and update `REACT_APP_API_URL`
4. `npm start`
## Backend
1. `cd backend`
2. `go mod download`
3. Create a `.env` file based on `.env.example` and update `DATABASE_URL` and `JWT_SECRET`
4. `go run cmd/api/main.go`