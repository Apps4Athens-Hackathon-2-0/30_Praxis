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
      job: "Οδηγός απορριματοφόρου",
      type: "public",
    },
  });

const listings = await prisma.listings.createMany({
  data: [
    {
      user_id: user.id,
      name: "Καθαρισμός Παραλίας 'Καθαρή Ακτή'",
      location: "Παραλία Σχινιά",
      description: "Ελάτε μαζί μας για να καθαρίσουμε μία από τις ομορφότερες παραλίες της Αττικής!",
      date: new Date("2025-12-01T18:00:00Z"),
    },
    {
      user_id: user.id,
      name: "Παρέα σε Ηλικιωμένους",
      location: "Πλάκα, Αθήνα",
      description: "Αναζητούμε εθελοντές για να περάσουν ένα απόγευμα κάνοντας παρέα και παίζοντας επιτραπέζια με τους ενοίκους του γηροκομείου.",
      date: new Date("2025-12-05T17:30:00Z"), // Άλλαξα την ώρα σε 5:30 μμ
    },
    {
      user_id: user.id,
      name: "Βραδινή Ομάδα Streetwork (Υποστήριξη Αστέγων)",
      location: "Μοναστηράκι, Αθήνα",
      description: "Βραδινή εξόρμηση στο κέντρο για διανομή φαγητού, νερού και ειδών πρώτης ανάγκης σε ανθρώπους που το έχουν ανάγκη.",
      date: new Date("2025-12-10T20:00:00Z"),
    },
    {
      user_id: user.id,
      name: "Μαγειρεύουμε στην Κοινωνική Κουζίνα",
      location: "Μοναστηράκι, Αθήνα",
      description: "Ελάτε να βοηθήσετε στην προετοιμασία και το μαγείρεμα 500 μερίδων φαγητού για το καθημερινό συσσίτιο.",
      date: new Date("2025-12-15T12:00:00Z"),
    },
    {
      user_id: user.id,
      name: "Εθελοντικό Workshop Ρομποτικής για Παιδιά",
      location: "Syntagma Square, Athens",
      description: "Αναζητούμε εθελοντές με γνώσεις τεχνολογίας για να βοηθήσουν σε ένα διασκεδαστικό workshop ρομποτικής για παιδιά από ιδρύματα.",
      date: new Date("2025-12-20T11:00:00Z"), // Άλλαξα την ώρα σε 11:00 πμ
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

