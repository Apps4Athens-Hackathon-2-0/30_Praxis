# Docker Setup Guide

This application is containerized with Docker and Docker Compose, running Next.js with PostgreSQL and Prisma ORM.

## Architecture

- **Next.js App**: Runs on port 3000
- **PostgreSQL Database**: Runs on port 5432
- **Network**: Both services communicate via Docker network `app-network`

## Prerequisites

- Docker Desktop installed
- Docker Compose installed

## Running the Application

### Start the Application

```bash
docker compose up --build
```

This will:
1. Build the Next.js Docker image
2. Pull the PostgreSQL image
3. Start both containers
4. Run Prisma migrations
5. Seed the database with sample events
6. Start the Next.js dev server

### Access the Application

- **Frontend**: http://localhost:3000
- **Database**: localhost:5432

### Stop the Application

```bash
docker compose down
```

### Stop and Remove Volumes (Fresh Start)

```bash
docker compose down -v
```

## Development Workflow

### View Logs

```bash
docker compose logs -f
```

### View Specific Service Logs

```bash
docker compose logs -f nextapp
docker compose logs -f postgres
```

### Access Prisma Studio

```bash
docker compose exec nextapp npx prisma studio
```

### Run Migrations

```bash
docker compose exec nextapp npx prisma migrate dev
```

### Seed Database

```bash
docker compose exec nextapp npx prisma db seed
```

## Environment Variables

The application uses the following environment variables:

- `DATABASE_URL`: PostgreSQL connection string
- `NODE_ENV`: Environment mode (development/production)

In Docker Compose, the DATABASE_URL uses `postgres` as the hostname (the service name).
For local development without Docker, use `localhost` instead.

## Database Connection

- **Docker Network**: `postgresql://postgres:admin@postgres:5432/athensmeet`
- **Local Development**: `postgresql://postgres:admin@localhost:5432/athensmeet`

The service name `postgres` resolves to the PostgreSQL container's IP within the Docker network.

## Troubleshooting

### Port Already in Use

If port 3000 or 5432 is already in use:

```bash
lsof -ti:3000 | xargs kill -9
lsof -ti:5432 | xargs kill -9
```

### Database Connection Issues

1. Ensure PostgreSQL container is running: `docker compose ps`
2. Check logs: `docker compose logs postgres`
3. Restart services: `docker compose restart`

### Clean Rebuild

```bash
docker compose down -v
docker compose build --no-cache
docker compose up
```
