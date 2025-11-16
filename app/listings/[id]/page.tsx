import { prisma } from "@/lib/prisma";
import Navbar from "../../components/Navbar";
import { notFound } from "next/navigation";

type Params = {
  params: Promise<{ id: string }>;
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString("el-GR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const tagList = (tags: string | null) =>
  (tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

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

export default async function ListingDetailsPage({ params }: Params) {
  const { id } = await params;
  if (!id) {
    notFound();
  }
  const listing = await prisma.listings.findUnique({
    where: { id },
    include: { user: true },
  });

  if (!listing) {
    notFound();
  }

  const tags = tagList(listing.tags);
  const organizer = organizerLabel(listing.user?.type);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/25 via-[#2563eb]/10 to-[#07d195]/30 px-4 pb-24 pt-6 lg:pt-10">
        <main className="mx-auto max-w-3xl space-y-6">
          <header className="space-y-2">
            <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[#2563eb]">{organizer}</p>
            <h1 className="text-3xl font-semibold text-[#0f172a]">{listing.name}</h1>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                <span aria-hidden>📍</span>
                {listing.location}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                <span aria-hidden>🗓️</span>
                {formatDate(listing.date.toISOString())}
              </span>
            </div>
          </header>

          <section className="rounded-[1.25rem] border border-[#2563eb]/15 bg-white/95 p-5 shadow-lg space-y-4">
            <div className="text-slate-700 leading-relaxed">
              {listing.description?.trim() ||
                "Δεν υπάρχει διαθέσιμη περιγραφή."}
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span
                    key={`${tag}-${i}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#2563eb]/30 bg-[#2563eb]/5 px-3 py-1 text-xs font-semibold text-[#0f172a]"
                  >
                    <span aria-hidden>🏷️</span>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-[1.25rem] border border-[#2563eb]/15 bg-white/95 p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[#2563eb]">Διοργανωτής</p>
                <p className="text-lg font-semibold text-[#0f172a]">{listing.user.name}</p>
                <p className="text-sm text-slate-600">{listing.user.email}</p>
              </div>
              <span className="inline-flex items-center justify-center rounded-full bg-[#2563eb]/10 px-3 py-2 text-xs font-semibold text-[#0f172a]">
                {organizer}
              </span>
            </div>
          </section>
        </main>
      </div>
      <Navbar />
    </>
  );
}
