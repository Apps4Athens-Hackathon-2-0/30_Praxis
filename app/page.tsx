import { prisma } from "@/lib/prisma";
import Navbar from "./components/Navbar";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import SignOutButton from "./components/SignOutButton";

const aiRecommendations = [
  {
    id: 1,
    name: "Pavlos32",
    role: "Συντονιστής εθελοντικής καθαριότητας",
    location: "Φάληρο, Αθήνα",
    match: "87% ταύτιση",
    interest: "Συνεργάζεται με τον Δήμο για καθαρισμούς",
  },
  {
    id: 2,
    name: "Th3od0ra",
    role: "Εκπρόσωπος τοπικής ΜΚΟ",
    location: "Περιστέρι, Αθήνα",
    match: "81% ταύτιση",
    interest: "Συντονίζει δράσεις ένταξης προσφύγων",
  },
  {
    id: 3,
    name: "SotosPapadop",
    role: "Ιδιώτης διοργανωτής mentoring",
    location: "Νέα Σμύρνη, Αθήνα",
    match: "76% ταύτιση",
    interest: "Υποστηρίζει νέους σε τεχνολογικά skills",
  },
];

export default async function Home() {
  const session = await getServerSession(authOptions);
  const listings = await prisma.listings.findMany({
    include: { user: true },
    orderBy: {
      date: "asc",
    },
  });

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const normalizeOrganizerType = (type?: string) => {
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

  const sampleOpportunities = [
    {
      id: "sample-local",
      name: "Καθαρισμός παραλίας Φλοίσβου",
      location: "Π. Φάληρο",
      date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      organizerLabel: "Τοπικές αρχές",
      tags: ["περιβάλλον", "καθαριότητα"],
      description:
        "Συντονισμένη δράση με τον δήμο για καθαρισμό ακτής και ενημέρωση για την ανακύκλωση.",
    },
    {
      id: "sample-org",
      name: "Διανομή τροφίμων σε οικογένειες",
      location: "Κολωνός",
      date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      organizerLabel: "Οργανισμός",
      tags: ["κοινωνική μέριμνα", "logistics"],
      description:
        "ΜΚΟ ζητά εθελοντές για συσκευασία και διανομή τροφίμων σε ευάλωτες ομάδες.",
    },
    {
      id: "sample-individual",
      name: "Mentoring νέων σε JavaScript",
      location: "online",
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      organizerLabel: "Ιδιώτης",
      tags: ["εκπαίδευση", "τεχνολογία"],
      description:
        "Ιδιώτης μέντορας οργανώνει online συναντήσεις για ενδυνάμωση νέων σε προγραμματισμό.",
    },
  ];

  const activityCount = 12;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/30 via-[#07d195]/25 to-[#07d195]/35 px-4 pb-24 pt-0 lg:pb-32">
        <main className="mx-auto max-w-6xl space-y-12">
          <section>
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="flex-1 min-w-[15rem] rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-xl mt-4 lg:mt-8">
                  {session ? (
                    <>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#07d195] text-xl font-semibold text-white">
                            {getInitials(session.user?.name || session.user?.email || "U")}
                          </div>
                          <div>
                            <h2 className="text-2xl font-semibold text-[#0f172a]">
                              {session.user?.name || session.user?.email}
                            </h2>
                            <p className="text-sm text-slate-500">Μέλος κοινότητας</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link
                            href="/profile"
                            className="rounded-full border border-[#2563eb]/40 px-4 py-2 text-sm font-semibold text-[#0f172a] hover:bg-[#2563eb]/5 transition-colors"
                          >
                            Προφίλ
                          </Link>
                          <SignOutButton label="Αποσύνδεση" />
                        </div>
                      </div>
                      <div className="mt-4 space-y-2 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                          <span aria-hidden>🌍</span>
                          <span>Αθήνα, Ελλάδα</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span aria-hidden>🎯</span>
                          <span>Ενεργός εθελοντής</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span aria-hidden>💬</span>
                          <span>«Κάνω τη διαφορά στην κοινότητά μου.»</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span aria-hidden>⭐</span>
                          <span>Συμμετείχες σε {activityCount} δράσεις</span>
                        </div>
                      </div>
                      <div className="mt-5 grid grid-cols-2 gap-3 text-center text-xs font-semibold text-slate-600">
                        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                          <p className="text-[0.55rem] uppercase tracking-[0.3em] text-slate-400">Εστίαση</p>
                          <p className="text-base text-[#0f172a]">Κοινότητα</p>
                        </div>
                        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                          <p className="text-[0.55rem] uppercase tracking-[0.3em] text-slate-400">Πόντοι</p>
                          <p className="text-base text-[#0f172a]">850</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-4 text-[#0f172a]">
                      <div className="mt-2 flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#07d195] text-xl font-semibold text-white">
                          {getInitials("Volunpeer")}
                        </div>
                        <div>
                          <h2 className="text-2xl font-semibold">Καλώς ήρθες στο Volunpeer</h2>
                          <p className="text-sm text-slate-500">Συνδέσου για να δεις τις προσωπικές σου επιλογές.</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href="/auth/signin"
                          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563eb] via-[#3eb8c7] to-[#07d195] px-5 py-2 text-sm font-semibold text-white shadow hover:scale-[1.02] transition-transform"
                        >
                          Σύνδεση
                        </Link>
                        <Link
                          href="/auth/signup"
                          className="inline-flex items-center justify-center rounded-full border border-[#2563eb]/40 px-5 py-2 text-sm font-semibold text-[#0f172a] hover:bg-[#2563eb]/5 transition-colors"
                        >
                          Εγγραφή
                        </Link>
                      </div>
                      <p className="text-sm text-slate-500">
                        Δημιούργησε προφίλ για να βλέπεις προτεινόμενους εθελοντές και δράσεις.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1 min-w-[15rem] rounded-[1.5rem] border border-[#2563eb]/25 bg-white/95 p-6 text-[#0f172a] shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#2563eb]">AI επιλογές</p>
                    <h3 className="text-2xl font-semibold text-[#0f1f2b]">Παρόμοιοι Εθελοντές</h3>
                  </div>
                </div>
                <div className="mt-5 space-y-4">
                  {aiRecommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="rounded-[1.25rem] border border-[#2563eb]/25 bg-white/95 p-4 text-[#0f172a] shadow-sm"
                    >
                      <p className="text-sm uppercase tracking-[0.4em] text-[#2563eb]">
                        {rec.match}
                      </p>
                      <div className="mt-2 flex flex-col gap-1">
                        <p className="text-lg font-semibold">{rec.name}</p>
                        <p className="text-sm text-slate-600">{rec.role}</p>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <span aria-hidden>📍</span>
                          <span>{rec.location}</span>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">{rec.interest}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="rounded-[1.5rem] border border-[#2563eb]/20 bg-white/90 p-6 shadow-lg">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Προτεινόμενες εθελοντικές ευκαιρίες</p>
              <h3 className="text-2xl font-semibold text-[#0f172a]">
                Σχετικές Ευκαιρίες για Εσάς
              </h3>
            </div>
            <div className="mt-6 space-y-4">
              {(() => {
                const dbOpportunities = listings.slice(0, 3).map((listing) => {
                  const organizer = normalizeOrganizerType((listing as any).user?.type);
                  const tags = tagList((listing as any).tags);
                  return {
                    id: listing.id,
                    name: listing.name,
                    location: listing.location,
                    date: new Date(listing.date),
                    organizerLabel: organizer,
                    tags,
                    description:
                      listing.description?.trim() ||
                      `Εθελοντική δράση από ${organizer.toLowerCase()} στην περιοχή ${listing.location}.`,
                  };
                });

                const opportunitiesToShow = dbOpportunities.length ? dbOpportunities : sampleOpportunities;

                return opportunitiesToShow.map((listing) => {
                  const listingDate = new Date(listing.date);
                  const diffHours = Math.round((listingDate.getTime() - Date.now()) / 36e5);
                  const relativeLabel =
                    diffHours === 0
                      ? "Σήμερα"
                      : diffHours > 0
                        ? diffHours >= 24
                          ? `Σε ${Math.round(diffHours / 24)} ημέρες`
                          : `Σε ${diffHours} ώρες`
                        : diffHours <= -24
                          ? `Πριν ${Math.abs(Math.round(diffHours / 24))} ημέρες`
                          : `Πριν ${Math.abs(diffHours)} ώρες`;

                  return (
                    <article
                      key={listing.id}
                      className="rounded-[1.1rem] border border-slate-200 bg-slate-100/70 p-5 text-[#0f172a] shadow-sm"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-500">
                            Εθελοντική ευκαιρία
                          </p>
                          <h4 className="text-lg font-semibold">{listing.name}</h4>
                          <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1">
                              <span aria-hidden>📍</span>
                              {listing.location}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1">
                              <span aria-hidden>🧭</span>
                              {listing.organizerLabel}
                            </span>
                            {(listing.tags || []).slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"
                              >
                                <span aria-hidden>🏷️</span>
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">
                        {listing.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-500">
                        <div className="flex items-center gap-2">
                          <span aria-hidden>🕒</span>
                          <span>
                            {listingDate.toLocaleDateString("el-GR", {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                            })}
                            ,{" "}
                            {listingDate.toLocaleTimeString("el-GR", {
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span aria-hidden>🗓️</span>
                          <span>{relativeLabel}</span>
                        </div>
                      </div>
                    </article>
                  );
                });
              })()}
            </div>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link href="/listings/new" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#3eb8c7] to-[#07d195] px-9 py-3 text-base font-semibold text-white shadow-lg transition-all hover:scale-[1.02]">
                Πρόσθεσε εκδήλωση
              </Link>
              <Link href="/listings" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#3eb8c7] to-[#07d195] px-9 py-3 text-base font-semibold text-white shadow-lg transition-all hover:scale-[1.02]">
                Δείτε περισσότερα
              </Link>
            </div>
          </div>

          {listings.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-xl text-[#0f172a] dark:text-gray-200">
                Δεν βρέθηκαν καταχωρημένες ευκαιρίες. Προβάλλουμε ενδεικτικές δράσεις για να πάρεις ιδέες.
              </p>
            </div>
          )}
        </main>
      </div>
      <Navbar />
    </>
  );
}
