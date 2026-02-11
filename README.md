# TaskFlow

Phase 1 delivers the baseline backend and frontend scaffolding with a clean, minimal UI and a health endpoint.

## Structure
- backend-app: Spring Boot backend (active)
- frontend: Next.js frontend

## Run (development)
Backend:
```
cd backend-app
./mvnw spring-boot:run
```
Frontend:
```
cd frontend
npm install
npm run dev
```

## Health endpoint
```
GET /api/health
```
