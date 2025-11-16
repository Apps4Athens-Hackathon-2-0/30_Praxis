import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import Navbar from "@/app/components/Navbar";
import man3 from "@/app/local_data/man3.png";
import man4 from "@/app/local_data/man4.png";
import woman2 from "@/app/local_data/woman2.png";
import woman3 from "@/app/local_data/woman3.png";

const applicants = [
  {
    id: "a1",
    name: "Ελένη Δημητρίου",
    focus: "Κοινωνική μέριμνα / διανομή τροφίμων",
    region: "Κολωνός, Αθήνα",
    availability: "Σαββατοκύριακα",
    avatar: woman3,
  },
  {
    id: "a2",
    name: "Άγγελος Μανώλης",
    focus: "Δενδροφύτευση & καθαρισμοί",
    region: "Νέα Σμύρνη, Αθήνα",
    availability: "Απογεύματα",
    avatar: man3,
  },
  {
    id: "a3",
    name: "Sofia Mentor",
    focus: "Mentoring νέων / τεχνολογία",
    region: "Online / Παγκράτι",
    availability: "Remote, βράδια",
    avatar: woman2,
  },
  {
    id: "a4",
    name: "Κώστας Παπακωνσταντίνου",
    focus: "Υποστήριξη ηλικιωμένων",
    region: "Περιστέρι, Αθήνα",
    availability: "Πρωινά",
    avatar: man4,
  },
];

const normalizeOrganizerType = (type?: string | null) => {
  const normalized = (type || "").toLowerCase();
  if (normalized.includes("org")) return "Οργανισμός";
  if (normalized.includes("local")) return "Τοπικές αρχές";
  return "Ιδιώτης";
};

const tagList = (tags: string | null) =>
  (tags || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

const calculatePoints = (listing: { user?: { type?: string | null }; tags: string | null }) => {
  const organizer = normalizeOrganizerType(listing.user?.type);
  const tagBonus = tagList(listing.tags).length * 5;
  const base = organizer === "Τοπικές αρχές" ? 60 : organizer === "Οργανισμός" ? 55 : 50;
  return base + tagBonus;
};

const formatDateTime = (date: Date) =>
  `${date.toLocaleDateString("el-GR", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })}, ${date.toLocaleTimeString("el-GR", { hour: "numeric", minute: "2-digit" })}`;

export default async function ListingDetails({ params }: { params: Promise<{ id: string }> }) {
  const now = Date.now();
  const sampleListings = [
    {
      id: "sample-local",
      name: "Καθαρισμός παραλίας Φλοίσβου",
      location: "Π. Φάληρο",
      description: "Συνεργασία με τον δήμο για καθαρισμό ακτής και ενημέρωση πολιτών για την ανακύκλωση.",
      tags: "περιβάλλον, καθαριότητα",
      date: new Date(now + 3 * 24 * 60 * 60 * 1000),
      user: { type: "local authorities" },
    },
    {
      id: "sample-org",
      name: "Διανομή τροφίμων σε ευάλωτες οικογένειες",
      location: "Κολωνός",
      description: "ΜΚΟ ζητά εθελοντές για συσκευασία και διανομή τροφίμων σε οικογένειες που το έχουν ανάγκη.",
      tags: "κοινωνική μέριμνα, τροφή, logistics",
      date: new Date(now + 5 * 24 * 60 * 60 * 1000),
      user: { type: "organization" },
    },
    {
      id: "sample-individual",
      name: "Mentoring νέων σε JavaScript",
      location: "Online / Παγκράτι",
      description: "Ιδιώτης μέντορας οργανώνει online συναντήσεις για ενδυνάμωση νέων σε προγραμματισμό και καριέρα.",
      tags: "εκπαίδευση, τεχνολογία, mentoring",
      date: new Date(now + 7 * 24 * 60 * 60 * 1000),
      user: { type: "individual" },
    },
  ];

  let listing:
    | {
        id: string;
        name: string;
        location: string;
        description: string | null;
        tags: string | null;
        date: Date;
        user: { type?: string | null };
      }
    | null = null;

  const { id } = await params;

  try {
    listing = await prisma.listings.findUnique({
      where: { id },
      include: { user: true },
    });
  } catch {
    listing = null;
  }

  if (!listing) {
    listing = sampleListings.find((s) => s.id === id) || sampleListings[0];
  }

  const tags = tagList(listing.tags);
  const organizer = normalizeOrganizerType(listing.user?.type);
  const points = calculatePoints(listing);
  const listingDate = new Date(listing.date);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/25 via-[#2563eb]/10 to-[#07d195]/30 px-4 pb-24 pt-6">
        <main className="mx-auto max-w-4xl space-y-6 text-[#0f172a]">
          <div className="flex items-center justify-between">
            <Link
              href="/organizations"
              className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/30 px-4 py-2 text-sm font-semibold text-[#0f172a] hover:bg-[#2563eb]/10 transition-colors"
            >
              ← Πίσω στις ευκαιρίες
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#3eb8c7] to-[#07d195] px-4 py-2 text-xs font-semibold text-white shadow">
              <span aria-hidden>⭐</span>
              {points} πόντοι
            </span>
          </div>

          <section className="rounded-[1.5rem] border border-[#2563eb]/20 bg-white/95 p-6 shadow-lg space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[#2563eb]">
                  {organizer}
                </p>
                <h1 className="text-3xl font-semibold">{listing.name}</h1>
                <p className="text-sm text-slate-600">{listing.description || "Εθελοντική δράση"}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                  <span aria-hidden>📍</span>
                  {listing.location}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                  <span aria-hidden>🗓️</span>
                  {formatDateTime(listingDate)}
                </span>
              </div>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#2563eb]/30 bg-[#2563eb]/5 px-3 py-1 text-xs font-semibold text-[#0f172a]"
                  >
                    <span aria-hidden>🏷️</span>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-[1.5rem] border border-[#2563eb]/20 bg-white/95 p-6 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[#2563eb]">Αιτήσεις</p>
                <h2 className="text-2xl font-semibold">Άτομα που ενδιαφέρονται</h2>
              </div>
              <span className="text-sm font-semibold text-slate-500">{applicants.length} αιτήσεις</span>
            </div>

            <div className="space-y-3">
              {applicants.map((applicant) => (
                <div
                  key={applicant.id}
                  className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#2563eb]/30 bg-white">
                      <Image src={applicant.avatar} alt={applicant.name} fill className="object-cover" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-[#0f172a]">{applicant.name}</h3>
                      <p className="text-sm text-slate-600">{applicant.focus}</p>
                      <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1">
                          <span aria-hidden>📍</span>
                          {applicant.region}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1">
                          <span aria-hidden>🕒</span>
                          {applicant.availability}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2563eb]/40 px-4 py-2 text-xs font-semibold text-[#0f172a] hover:bg-[#2563eb]/5 transition-colors">
                    Προβολή προφίλ
                  </button>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
      <Navbar />
    </>
  );
}
