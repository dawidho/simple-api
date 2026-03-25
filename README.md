# Simple API - Two Separate Projects

This repo now contains two independent projects:

- `user-service` - user CRUD + authentication
- `habit-service` - habit CRUD

Each project has:

- separate `package.json`
- separate Prisma schema and migrations path
- separate `.env` file
- separate database connection via its own `DATABASE_URL`
- separate startup command

## Run Both Services Together

From the repository root:

```bash
npm run install:all
npm run start:all
```

This starts:

- `user-service` on `http://127.0.0.1:3000`
- `habit-service` on `http://127.0.0.1:3001`

## User Service

```bash
cd user-service
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run start
```

Default URL: `http://127.0.0.1:3000`

## Habit Service

```bash
cd habit-service
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run start
```

Default URL: `http://127.0.0.1:3001`

## Database Separation

Use different database names in each `.env`:

- `user-service/.env` -> `DATABASE_URL=.../user_service_db...`
- `habit-service/.env` -> `DATABASE_URL=.../habit_service_db...`

This gives complete DB-level isolation between the two services.
