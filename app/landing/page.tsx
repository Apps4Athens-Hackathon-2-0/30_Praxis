import Link from "next/link";
import Navbar from "../components/Navbar";
import { Map, Users, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200">
        <main className="mx-auto max-w-sm px-4 pb-24 pt-6">
          <header className="rounded-3xl bg-gradient-to-br from-[#07d195]/35 via-[#60a5fa]/25 to-[#e9d5ff]/40 p-6 text-center shadow-lg">
            <h1 className="text-3xl font-bold text-[#0f172a]">🌿 Volunpeer</h1>
            <p className="mt-2 text-sm text-slate-700">
              Εξερευνήστε συνεργατικές ευκαιρίες εθελοντισμού και κερδίστε!
            </p>
            <Link
              href="/listings"
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#2563eb] via-[#3eb8c7] to-[#07d195] px-6 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-[1.02]"
            >
              Εξερευνήστε
            </Link>
          </header>

          <section className="mt-6 overflow-hidden rounded-3xl bg-slate-100 shadow">
            <div className="space-y-5 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border bg-white">
                <Map className="h-6 w-6 text-[#0f172a]" />
              </div>
              <h2 className="text-lg font-semibold text-[#0f172a]">Ανακάλυψε εθελοντικές δραστηριότητες</h2>
              <p className="text-sm text-slate-600">
                Βρες εθελοντικές ενέργειες άμεσα όπου μπορείς να συμβάλεις!
              </p>
            </div>
          </section>

          <section className="mt-6 overflow-hidden rounded-3xl bg-slate-100 shadow">
            <div className="space-y-5 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border bg-white">
                <Users className="h-6 w-6 text-[#0f172a]" />
              </div>
              <h2 className="text-lg font-semibold text-[#0f172a]">Ανακάλυψε νέες εθελοντικές κοινότητες</h2>
              <p className="text-sm text-slate-600">
                Βρες ανθρώπους με όμοιες εθελοντικές προθέσεις.
              </p>
            </div>
          </section>

          <section className="mt-6 overflow-hidden rounded-3xl bg-slate-100 shadow">
            <div className="space-y-5 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border bg-white">
                <Star className="h-6 w-6 text-[#0f172a]" />
              </div>
              <h2 className="text-lg font-semibold text-[#0f172a]">Πες μας τα προσόντα σου</h2>
              <p className="text-sm text-slate-600">
                Ψάχνεις να συνεισφέρεις σε εθελοντικές οργανώσεις;
              </p>
              <p className="text-sm text-slate-600">
                Πες μας τα προσόντα σου για να σου προτείνουμε τις ανάλογες οργανώσεις!
              </p>
            </div>
          </section>
        </main>
      </div>
      <Navbar />
    </>
  );
}

