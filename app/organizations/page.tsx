import { prisma } from "@/lib/prisma";
import Navbar from "../components/Navbar";
import Link from "next/link";
import DeleteListingButton from "../components/DeleteListingButton";

type PanelListing = {
  id: string;
  name: string;
  location: string;
  description: string;
  tags: string | null;
  date: string;
  user: {
    id: string;
    name: string;
    email: string;
    password: string;
    job: string | null;
    type: string;
    createdAt: string;
  };
};

const normalizeOrganizerType = (type?: string) => {
  const v = (type || "").toLowerCase();
  if (v.includes("org")) return "organization";
  if (v.includes("local")) return "local authorities";
  return "individual";
};

const organizerLabel = (type?: string) => {
  const v = normalizeOrganizerType(type);
  if (v === "organization") return "Οργανισμός";
  if (v === "local authorities") return "Τοπικές αρχές";
  return "Ιδιώτης";
};

const tagList = (tags: string | null) =>
  (tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

export default async function OrganizationsPage() {
  const listings = await prisma.listings.findMany({
    include: { user: true },
    orderBy: { date: "asc" },
  });

  const serializableListings: PanelListing[] = listings.map((l: any) => ({
    id: l.id,
    name: l.name,
    location: l.location,
    description: l.description,
    tags: l.tags,
    date: l.date.toISOString(),
    user: {
      id: l.user.id,
      name: l.user.name,
      email: l.user.email,
      password: l.user.password,
      job: l.user.job,
      type: l.user.type,
      createdAt: l.user.createdAt.toISOString(),
    },
  }));

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/25 via-[#2563eb]/10 to-[#07d195]/30 px-4 pb-24 pt-4 lg:pt-8">
        <main className="mx-auto max-w-5xl space-y-6">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[#2563eb]">Organizers</p>
            <h1 className="text-3xl font-semibold text-[#0f172a]">Οι δράσεις μου</h1>
            <p className="text-sm text-slate-600">
              Δες όλες τις καταχωρήσεις που είναι διαθέσιμες για εθελοντές. Πάτησε σε μία για λεπτομέρειες.
            </p>
            <div className="pt-2">
              <Link
                href="/listings/new"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563eb] via-[#3eb8c7] to-[#07d195] px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:scale-[1.02]"
              >
                Δημιουργία νέας δράσης
              </Link>
            </div>
          </header>

          <section className="space-y-3">
            {serializableListings.map((listing) => {
              const tags = tagList(listing.tags);
              const organizer = organizerLabel(listing.user?.type);
              const dateLabel = new Date(listing.date).toLocaleDateString("el-GR", {
                weekday: "short",
                month: "short",
                day: "numeric",
              });

              return (
                <div
                  key={listing.id}
                  className="relative rounded-[1.25rem] border border-[#2563eb]/15 bg-white/95 p-4 shadow-lg"
                >
                  <Link
                    href={`/listings/${listing.id}`}
                    className="block transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    <div className="flex flex-col">
                    <div className="space-y-1">
                      <p className="text-[0.65rem] uppercase tracking-[0.3em] text-[#2563eb]">{organizer}</p>
                      <h3 className="text-xl font-semibold text-[#0f172a]">{listing.name}</h3>
                      <p className="text-sm text-slate-600">
                        {listing.description?.trim() ||
                          "Περιγραφή δεν είναι διαθέσιμη για αυτή την καταχώριση."}
                      </p>
                    </div>
                      <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                          <span aria-hidden>📍</span>
                          {listing.location}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                          <span aria-hidden>🗓️</span>
                          {dateLabel}
                        </span>
                      </div>
                    </div>
                  </Link>

                  {tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {tags.map((tag, index) => (
                        <span
                          key={`${listing.id}-${tag}-${index}`}
                          className="inline-flex items-center gap-1 rounded-full border border-[#2563eb]/30 bg-[#2563eb]/5 px-3 py-1 text-xs font-semibold text-[#0f172a]"
                        >
                          <span aria-hidden>🏷️</span>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {/* <DeleteListingButton id={listing.id} /> */}
                </div>
              );
            })}
          </section>
        </main>
      </div>
      <Navbar />
    </>
  );
}
