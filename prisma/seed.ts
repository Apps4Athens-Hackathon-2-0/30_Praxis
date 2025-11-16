import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.listings.deleteMany();
  await prisma.user.deleteMany();

  const user = await prisma.user.create({
    data: {
      name: "AnastasiaMauridou",
      email: "anMaurid@gmail.com",
      password: "password123",
      job: "Community Organizer",
      type: "public",
    },
  });

  const listings = await prisma.listings.createMany({
    data: [
      {
        user_id: user.id,
        name: "Athens Tech Meetup",
        location: "Syntagma Square, Athens",
        description: "Join us for tech talks and networking.",
        date: new Date("2025-12-01T18:00:00Z"),
      },
      {
        user_id: user.id,
        name: "Greek Philosophy Discussion",
        location: "Plaka District, Athens",
        description: "Explore ancient Greek philosophy.",
        date: new Date("2025-12-05T19:30:00Z"),
      },
      {
        user_id: user.id,
        name: "Acropolis Night Tour",
        location: "Acropolis Museum, Athens",
        description: "Experience the Acropolis after hours.",
        date: new Date("2025-12-10T20:00:00Z"),
      },
      {
        user_id: user.id,
        name: "Mediterranean Food Festival",
        location: "Monastiraki, Athens",
        description: "Taste Mediterranean cuisine.",
        date: new Date("2025-12-15T12:00:00Z"),
      },
      {
        user_id: user.id,
        name: "Athens Startup Networking",
        location: "Psiri, Athens",
        description: "Connect with entrepreneurs.",
        date: new Date("2025-12-20T17:00:00Z"),
      },
    ],
  });

  console.log(`Created 1 user and ${listings.count} listings`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

