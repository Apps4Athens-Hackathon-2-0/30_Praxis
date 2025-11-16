import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import Navbar from "../components/Navbar";
import ListingsFilterPanel from "./ListingsFilterPanel";

type ListingWithUser = Prisma.listingsGetPayload<{ include: { user: true } }>;
type SerializableListing = Omit<ListingWithUser, "date" | "createdAt" | "user"> & {
  date: string;
  createdAt: string;
  user: Omit<ListingWithUser["user"], "createdAt"> & { createdAt: string };
};

export default async function ListingsPage() {
  const listings = await prisma.listings.findMany({
    include: { user: true },
    orderBy: { date: "asc" },
  });

  const now = Date.now();
  const sampleListings: SerializableListing[] = [
    {
      id: "sample-local",
      name: "Καθαρισμός παραλίας Φλοίσβου",
      location: "Π. Φάληρο",
      description: "Δράση με τον δήμο για καθαρισμό και ενημέρωση πολιτών.",
      tags: "περιβάλλον, καθαριότητα",
      date: new Date(now + 3 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now).toISOString(),
      user_id: "sample-user-local",
      user: {
        id: "sample-user-local",
        name: "Δήμος Παλαιού Φαλήρου",
        email: "local@volunpeer.local",
        password: "placeholder",
        job: "Δήμος",
        type: "local authorities",
        createdAt: new Date(now).toISOString(),
      },
    },
    {
      id: "sample-org",
      name: "Διανομή τροφίμων με ΜΚΟ",
      location: "Κολωνός",
      description: "ΜΚΟ αναζητά εθελοντές για διανομή τροφίμων σε ευάλωτα νοικοκυριά.",
      tags: "τροφή, κοινωνική μέριμνα",
      date: new Date(now + 5 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now).toISOString(),
      user_id: "sample-user-org",
      user: {
        id: "sample-user-org",
        name: "Κοινότητα Αλληλεγγύης",
        email: "org@volunpeer.local",
        password: "placeholder",
        job: "ΜΚΟ",
        type: "organization",
        createdAt: new Date(now).toISOString(),
      },
    },
    {
      id: "sample-individual",
      name: "Mentoring νέων σε JavaScript",
      location: "online",
      description: "Ιδιώτης μέντορας οργανώνει online συναντήσεις για προγραμματισμό.",
      tags: "εκπαίδευση, τεχνολογία",
      date: new Date(now + 7 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now).toISOString(),
      user_id: "sample-user-individual",
      user: {
        id: "sample-user-individual",
        name: "Maria Mentor",
        email: "individual@volunpeer.local",
        password: "placeholder",
        job: "Mentor",
        type: "individual",
        createdAt: new Date(now).toISOString(),
      },
    },
  ];

  const sourceListings = listings.length > 0 ? listings : sampleListings;

  const serializableListings: SerializableListing[] = sourceListings.map((listing: any) => ({
    ...listing,
    date: (listing.date instanceof Date ? listing.date : new Date(listing.date)).toISOString(),
    createdAt: (listing.createdAt instanceof Date ? listing.createdAt : new Date(listing.createdAt)).toISOString(),
    user: {
      ...listing.user,
      createdAt:
        listing.user.createdAt instanceof Date
          ? listing.user.createdAt.toISOString()
          : new Date(listing.user.createdAt).toISOString(),
    },
  }));

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/25 via-[#2563eb]/10 to-[#07d195]/30 px-4 pb-24 pt-4 lg:pt-8">
        <main className="mx-auto max-w-5xl space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[#2563eb]">Αναζήτηση</p>
            <h1 className="text-3xl font-semibold text-[#0f172a]">Εξερεύνησε εθελοντικές ευκαιρίες</h1>
            <p className="text-sm text-slate-600">
              Βρες δράσεις από ιδιώτες, τοπικές αρχές ή οργανισμούς και προσαρμόσου στις ανάγκες σου με τα φίλτρα.
            </p>
          </header>

          <ListingsFilterPanel listings={serializableListings} />
        </main>
      </div>
      <Navbar />
    </>
  );
}
