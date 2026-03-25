# User Service

User microservice for:

- user CRUD endpoints
- authentication endpoints (`/login`, `/refresh`)

## Requirements

- Node.js 18+
- PostgreSQL

## Setup

```bash
cd user-service
cp .env.example .env
npm install
```

Edit `.env` and set `DATABASE_URL` to your user-service database.
Also ensure `JWT_SECRET` is set to the same value as in `habit-service/.env`, because `habit-service` verifies access tokens issued by `user-service`.

## Prepare database

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Run service

```bash
npm run start
```

Service starts on `http://127.0.0.1:3000` by default.

## Useful scripts

- `npm run start` - start API
- `npm run typecheck` - TypeScript check
- `npm run prisma:generate` - generate Prisma client
- `npm run prisma:migrate` - run migrations in development

## Main routes

- `GET /v1/api/users`
- `GET /v1/api/users/:userId`
- `POST /v1/api/users`
- `PATCH /v1/api/users/:userId`
- `DELETE /v1/api/users/:userId`
- `POST /v1/api/login`
- `POST /v1/api/refresh`

## Authorization

The following endpoints require:

- `Authorization: Bearer <accessToken>`

- `GET /v1/api/users/:userId`
- `PATCH /v1/api/users/:userId`
- `DELETE /v1/api/users/:userId`

and the token user id must match `:userId`.
