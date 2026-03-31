# MediOn

Compare prescription prices across pharmacies—search by brand or generic name and see side-by-side pricing.

## Features

- Account sign-up and sign-in (JWT)
- Medicine search by name or generic name
- Price comparison across multiple pharmacies
- Responsive layout with a custom UI (not a template clone)

## Tech stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: PostgreSQL with Prisma
- **Auth**: JWT

## Quick start

1. Clone this repository.
2. Backend:
   ```bash
   cd backend
   npm install
   npx prisma generate
   npx prisma migrate dev
   npm start
   ```
3. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Environment variables

### Backend (`.env`)

```
DATABASE_URL="your_postgresql_url"
JWT_SECRET="your_jwt_secret"
```

### Frontend (`.env`)

```
VITE_API_URL="http://localhost:5000/api"
```

## Deployment

- Backend: e.g. Render, Railway, or any Node host
- Frontend: e.g. Vercel or Netlify

## License

Use and modify for your own projects; attribute original authors if you redistribute their code.
# MediOn
