import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.event.deleteMany();

  const events = await prisma.event.createMany({
    data: [
      {
        name: "Athens Tech Meetup",
        location: "Syntagma Square, Athens",
        date: new Date("2025-12-01T18:00:00Z"),
      },
      {
        name: "Greek Philosophy Discussion",
        location: "Plaka District, Athens",
        date: new Date("2025-12-05T19:30:00Z"),
      },
      {
        name: "Acropolis Night Tour",
        location: "Acropolis Museum, Athens",
        date: new Date("2025-12-10T20:00:00Z"),
      },
      {
        name: "Mediterranean Food Festival",
        location: "Monastiraki, Athens",
        date: new Date("2025-12-15T12:00:00Z"),
      },
      {
        name: "Athens Startup Networking",
        location: "Psiri, Athens",
        date: new Date("2025-12-20T17:00:00Z"),
      },
    ],
  });

  console.log(`Created ${events.count} events`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

