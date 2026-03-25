# Habit Service

Habit microservice for:

- habit CRUD endpoints

## Requirements

- Node.js 18+
- PostgreSQL

## Setup

```bash
cd habit-service
cp .env.example .env
npm install
```

Edit `.env` and set `DATABASE_URL` to your habit-service database.
Also ensure `JWT_SECRET` matches the `JWT_SECRET` used by `user-service`, since habit-service verifies tokens issued by user-service.

## Prepare database

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Run service

```bash
npm run start
```

Service starts on `http://127.0.0.1:3001` by default.

## Useful scripts

- `npm run start` - start API
- `npm run typecheck` - TypeScript check
- `npm run prisma:generate` - generate Prisma client
- `npm run prisma:migrate` - run migrations in development

## Main routes

- `POST /v1/api/habits`
- `GET /v1/api/habits/user/:userId`
- `GET /v1/api/habits/:id`
- `PUT /v1/api/habits/:id`
- `DELETE /v1/api/habits/:id`

## Authorization

All habit endpoints require:

- `Authorization: Bearer <accessToken>`

Tokens are issued by `user-service` and validated using the shared `JWT_SECRET`.
