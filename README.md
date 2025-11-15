# AthensMeet

A modern event discovery platform built with Next.js, PostgreSQL, and Prisma ORM. Fully containerized with Docker for easy development and deployment.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **PostgreSQL** - Database
- **Prisma ORM** - Database toolkit
- **Tailwind CSS** - Styling
- **Docker & Docker Compose** - Containerization

## Quick Start with Docker (Recommended)

The easiest way to run this application is using Docker Compose:

```bash
docker compose up --build
```

This will:
- Start PostgreSQL database
- Run database migrations
- Seed sample events
- Start the Next.js app on http://localhost:3000

That's it! The app is now running with a fully populated database.

### Docker Commands

```bash
docker compose up --build
docker compose down
docker compose down -v
docker compose logs -f
```

See [DOCKER_SETUP.md](./DOCKER_SETUP.md) for detailed Docker documentation.

## Local Development (Without Docker)

### Prerequisites

- Node.js 18+
- PostgreSQL installed and running

### Setup

1. Install dependencies:

```bash
npm install
```

2. Set up PostgreSQL and create database:

```bash
createdb athensmeet
```

3. Configure environment variables:

```bash
DATABASE_URL="postgresql://postgres:admin@localhost:5432/athensmeet"
```

4. Run Prisma migrations:

```bash
npm run prisma:migrate
```

5. Seed the database:

```bash
npm run prisma:seed
```

6. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Database Management

### Prisma Commands

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:push
npm run prisma:studio
npm run prisma:seed
```

### Prisma Studio

View and edit your database with Prisma Studio:

```bash
npm run prisma:studio
```

## Project Structure

```
├── app/
│   ├── api/events/       # API routes
│   ├── page.tsx          # Home page displaying events
│   └── layout.tsx        # Root layout
├── lib/
│   └── prisma.ts         # Prisma client singleton
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Database seeding script
├── Dockerfile            # Docker configuration
└── docker-compose.yml    # Docker Compose configuration
```

## Features

- Server-side rendered event listing
- PostgreSQL database with Prisma ORM
- Sample event data seeding
- Responsive design with Tailwind CSS
- Docker containerization for easy deployment

## Database Schema

### Event Model

- `id` - UUID primary key
- `name` - Event name
- `location` - Event location in Athens
- `date` - Event date and time
- `createdAt` - Creation timestamp

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
- [Docker Documentation](https://docs.docker.com)
