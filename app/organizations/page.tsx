"use client";

import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";

type Organization = {
  id: string;
  name: string;
  type: "organization" | "local";
  region: string;
  focus: string;
  need: string;
  contact: string;
};

const organizations: Organization[] = [
  {
    id: "o1",
    name: "Δήμος Αθηναίων",
    type: "local",
    region: "Κέντρο Αθήνας",
      focus: "Περιβάλλον & καθαριότητα",
      need: "Εθελοντές για καθαρισμούς και ανακύκλωση",
      contact: "contact@cityofathens.gov",
    },
    {
      id: "o2",
      name: "Κοινότητα Αλληλεγγύης",
      type: "organization",
      region: "Κολωνός",
      focus: "Κοινωνική μέριμνα",
      need: "Συσκευασία και διανομή τροφίμων",
      contact: "info@solidarity.org",
    },
    {
      id: "o3",
      name: "ΜΚΟ Παιδεία Τώρα",
      type: "organization",
      region: "Νέα Ιωνία",
      focus: "Εκπαίδευση & mentoring",
      need: "Μέντορες για ψηφιακές δεξιότητες",
      contact: "hello@paideia-now.org",
    },
    {
      id: "o4",
      name: "Δήμος Παλαιού Φαλήρου",
      type: "local",
      region: "Π. Φάληρο",
      focus: "Πράσινο & δενδροφύτευση",
      need: "Εθελοντές για δενδροφυτεύσεις και ποτίσματα",
      contact: "volunteers@palaiofaliro.gov",
    },
  ];

const typeLabel = (type: Organization["type"]) =>
  type === "local" ? "Τοπικές αρχές" : "Ιδιωτικός/ΜΚΟ";

export default function OrganizationsPage() {
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("");

  const filteredOrganizations = useMemo(() => {
    const query = search.trim().toLowerCase();
    const regionQuery = regionFilter.trim().toLowerCase();
    return organizations.filter((org) => {
      const matchesQuery =
        !query ||
        org.name.toLowerCase().includes(query) ||
        org.focus.toLowerCase().includes(query) ||
        org.need.toLowerCase().includes(query);
      const matchesRegion = !regionQuery || org.region.toLowerCase().includes(regionQuery);
      return matchesQuery && matchesRegion;
    });
  }, [search, regionFilter]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/20 via-[#2563eb]/10 to-[#07d195]/25 px-4 pb-24 pt-8">
        <main className="mx-auto max-w-5xl space-y-6 text-[#0f172a]">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[#2563eb]">Organizations</p>
            <h1 className="text-3xl font-semibold">Οργανισμοί & φορείς συνεργασίας</h1>
            <p className="text-sm text-slate-600">
              Βρες ιδιωτικούς φορείς, ΜΚΟ και τοπικές αρχές που αναζητούν εθελοντές.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <span aria-hidden>🔍</span>
              <input
                type="search"
                placeholder="Όνομα ή δράση"
                className="w-full bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <span aria-hidden>📍</span>
              <input
                type="search"
                placeholder="Περιοχή (π.χ. Π. Φάληρο)"
                className="w-full bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
              />
            </label>
          </div>

          <div className="space-y-3">
            {filteredOrganizations.map((org) => (
              <article
                key={org.id}
                className="rounded-2xl border border-[#2563eb]/20 bg-white/95 p-4 shadow-lg"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[#2563eb]">
                      {typeLabel(org.type)}
                    </p>
                    <h3 className="text-xl font-semibold">{org.name}</h3>
                    <p className="text-sm text-slate-600">{org.focus}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                      <span aria-hidden>📍</span>
                      {org.region}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                      <span aria-hidden>🧭</span>
                      {typeLabel(org.type)}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                      <span aria-hidden>✉️</span>
                      {org.contact}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{org.need}</p>
              </article>
            ))}

            {filteredOrganizations.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#2563eb]/30 bg-white/80 p-6 text-center text-sm text-slate-600 shadow-inner">
                Δεν βρέθηκαν οργανισμοί με αυτά τα κριτήρια. Δοκίμασε άλλη περιοχή ή δράση.
              </div>
            )}
          </div>
        </main>
      </div>
      <Navbar />
    </>
  );
}
