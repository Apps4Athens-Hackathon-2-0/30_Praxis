import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.listings.deleteMany();
  await prisma.user.deleteMany();

  const localAuthority = await prisma.user.create({
    data: {
      name: "Δήμος Αθηναίων",
      email: "municipality@volunpeer.local",
      password: "password123",
      job: "Τοπική αρχή",
      type: "local authorities",
    },
  });

  const organization = await prisma.user.create({
    data: {
      name: "Κοινότητα Αλληλεγγύης",
      email: "ngo@volunpeer.local",
      password: "password123",
      job: "ΜΚΟ",
      type: "organization",
    },
  });

  const individual = await prisma.user.create({
    data: {
      name: "Maria Mentor",
      email: "mentor@volunpeer.local",
      password: "password123",
      job: "Mentor",
      type: "individual",
    },
  });

  const listings = await prisma.listings.createMany({
    data: [
      {
        user_id: localAuthority.id,
        name: "Καθαρισμός παραλίας Φλοίσβου",
        location: "Π. Φάληρο, Αθήνα",
        description: "Συνεργασία με τον δήμο για καθαρισμό ακτής και ενημέρωση πολιτών για την ανακύκλωση.",
        tags: "περιβάλλον, καθαριότητα",
        date: new Date("2025-12-01T09:00:00Z"),
      },
      {
        user_id: organization.id,
        name: "Διανομή τροφίμων σε ευάλωτες οικογένειες",
        location: "Κολωνός, Αθήνα",
        description: "ΜΚΟ ζητά εθελοντές για συσκευασία και διανομή τροφίμων σε οικογένειες που το έχουν ανάγκη.",
        tags: "κοινωνική μέριμνα, τροφή, logistics",
        date: new Date("2025-12-05T14:00:00Z"),
      },
      {
        user_id: individual.id,
        name: "Mentoring νέων σε JavaScript",
        location: "Online",
        description: "Ιδιώτης μέντορας οργανώνει online συναντήσεις για ενδυνάμωση νέων σε προγραμματισμό και καριέρα.",
        tags: "εκπαίδευση, τεχνολογία, mentoring",
        date: new Date("2025-12-10T17:00:00Z"),
      },
      {
        user_id: organization.id,
        name: "Συλλογή ρούχων για χειμώνα",
        location: "Αμπελόκηποι, Αθήνα",
        description: "Εθελοντική δράση συλλογής και διαλογής ρούχων για δομές φιλοξενίας.",
        tags: "ρούχα, κοινωνική αλληλεγγύη",
        date: new Date("2025-12-15T11:00:00Z"),
      },
      {
        user_id: localAuthority.id,
        name: "Δενδροφύτευση στον Λόφο Στρέφη",
        location: "Εξάρχεια, Αθήνα",
        description: "Τοπική αρχή και κάτοικοι φυτεύουν νέα δέντρα και φροντίζουν τον λόφο.",
        tags: "περιβάλλον, δενδροφύτευση",
        date: new Date("2025-12-20T10:00:00Z"),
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
