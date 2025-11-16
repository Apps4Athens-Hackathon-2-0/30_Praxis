import { prisma } from "@/lib/prisma";
import Navbar from "./components/Navbar";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const aiRecommendations = [
  {
    id: 1,
    name: "Pavlos32",
    role: "Υπεύθυνος Κοινοτικού Κήπου",
    location: "Καλλιθέα, Αθήνα",
    match: "87% ταύτιση",
    interest: "Λάτρης των ζώων",
  },
  {
    id: 2,
    name: "Th3od0ra",
    role: "Βοήθεια Ηλικιωμένων",
    location: "Περιστέρι, Αθήνα",
    match: "81% ταύτιση",
    interest: "Λάτρης της τουλίπας και της Φύσης",
  },
  {
    id: 3,
    name: "SotosPapadop",
    role: "Διοργανωτής Εκδηλώσεων Τεχνολογίας",
    location: "Νέα Σμύρνη, Αθήνα",
    match: "76% ταύτιση",
    interest: "Υποστηρικτής καθαρισμού θαλασσών",
  },
];

export default async function Home() {
  const session = await getServerSession(authOptions);
  const listings = await prisma.listings.findMany({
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

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/30 via-[#07d195]/25 to-[#07d195]/35 px-4 pb-24 pt-0 lg:pb-32">
        <main className="mx-auto max-w-6xl space-y-12">
          <section>
            <div className="space-y-6">
              {session && (
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <Link href="/profile" className="flex-1 min-w-[15rem] rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-xl mt-4 lg:mt-8 hover:shadow-2xl transition-shadow cursor-pointer">
                    <div className="mt-4 flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#07d195] text-xl font-semibold text-white">
                        {getInitials(session.user?.name || session.user?.email || "U")}
                      </div>
                      <div>
                        <h2 className="text-2xl font-semibold text-[#0f172a]">{session.user?.name || session.user?.email}</h2>
                        <p className="text-sm text-slate-500">Μέλος κοινότητας</p>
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
                  </Link>
                </div>
              )}

              <div className="flex-1 min-w-[15rem] rounded-[1.5rem] border border-[#2563eb]/25 bg-white/95 p-6 text-[#0f172a] shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#2563eb]">AI επιλογές</p>
                    <h3 className="text-2xl font-semibold text-[#0f1f2b]">Παρόμοιοι Εθελοντές</h3>
                  </div>
                  <span className="rounded-full bg-white/80 px-3 py-1 text-xs uppercase tracking-wide text-[#0f2a5f]">
                    Έξυπνη ταύτιση
                  </span>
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
                      <div className="mt-2 flex items-center justify-between">
                        <div>
                          <p className="text-lg font-semibold">{rec.name}</p>
                          <p className="text-sm text-slate-600">{rec.role}</p>
                        </div>
                        <span className="text-sm text-slate-500">{rec.location}</span>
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
              <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Προτεινόμενες συναντήσεις</p>
              <h3 className="text-2xl font-semibold text-[#0f172a]">
                Σχετικές Ευκαιρίες για Εσάς
              </h3>
            </div>
            <div className="mt-6 space-y-4">
              {listings.slice(0, 3).map((listing: { id: string; name: string; location: string; date: Date }) => {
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
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-500">
                          Συνάντηση
                        </p>
                        <h4 className="text-lg font-semibold">{listing.name}</h4>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                        <span aria-hidden>📍</span>
                        {listing.location}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">
                      Ελάτε μαζί μας για να καθαρίσουμε μία από τις ομορφότερες παραλίες της Αττικής! Μετά τον καθαρισμό, θα ακολουθήσει σύντομη ενημέρωση για τη θαλάσσια ρύπανση και την ανακύκλωση.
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
              })}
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
                Δεν βρέθηκαν ευκαιρίες. Τρέξτε το seed script για να προστεθούν δείγματα.
              </p>
            </div>
          )}
        </main>
      </div>
      <Navbar />
    </>
  );
}
