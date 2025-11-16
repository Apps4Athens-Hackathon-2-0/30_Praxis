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

  const serializableListings: SerializableListing[] = listings.map((listing) => ({
    ...listing,
    date: listing.date.toISOString(),
    createdAt: listing.createdAt.toISOString(),
    user: {
      ...listing.user,
      createdAt: listing.user.createdAt.toISOString(),
    },
  }));

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/25 via-[#2563eb]/10 to-[#07d195]/30 px-4 pb-24 pt-4 lg:pt-8">
        <main className="mx-auto max-w-5xl space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[#2563eb]">Αναζήτηση</p>
            <h1 className="text-3xl font-semibold text-[#0f172a]">Εξερεύνησε όλες τις ευκαιρίες</h1>
            <p className="text-sm text-slate-600">
              Δες ό,τι συμβαίνει στην κοινότητα και προσαρμόσου στις ανάγκες σου με τα φίλτρα.
            </p>
          </header>

          <ListingsFilterPanel listings={serializableListings} />
        </main>
      </div>
      <Navbar />
    </>
  );
}
