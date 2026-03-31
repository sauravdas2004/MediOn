# MediOn — backend

REST API for the MediOn medicine price comparison app.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env`:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/medion"
   JWT_SECRET="your_jwt_secret_key"
   ```

3. Migrations and Prisma client:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

4. Start the server:
   ```bash
   npm start
   ```

## API

### Auth
- `POST /api/auth/register` — register
- `POST /api/auth/login` — login
- `GET /api/auth/me` — current user (Bearer token)

### Medicines
- `GET /api/medicines/search?query=...` — search medicines and prices

## Deploy notes

Typical build: `npm install && npx prisma generate && npx prisma migrate deploy`  
Start: `npm start`  
Set `DATABASE_URL`, `JWT_SECRET`, and `NODE_ENV=production` on the host.
