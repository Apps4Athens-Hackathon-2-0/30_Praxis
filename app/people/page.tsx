"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Navbar from "../components/Navbar";
import man3 from "../local_data/man3.png";
import man4 from "../local_data/man4.png";
import woman3 from "../local_data/woman3.png";
import woman4 from "../local_data/woman4.png";

type Person = {
  id: string;
  name: string;
  focus: string;
  region: string;
  type: "individual" | "organization" | "local";
  availability: string;
  contact: string;
  avatar: any;
};

const people: Person[] = [
  {
    id: "p1",
    name: "Ελένη Καρά",
    focus: "Διανομή τροφίμων / κοινωνική μέριμνα",
    region: "Κολωνός, Αθήνα",
    type: "organization",
    availability: "Σαββατοκύριακα",
    contact: "elenikara@solidarity.gr",
    avatar: woman3,
  },
  {
    id: "p2",
    name: "Γιάννης Δήμου",
    focus: "Δενδροφύτευση και καθαρισμοί",
    region: "Νέα Σμύρνη, Αθήνα",
    type: "local",
    availability: "Καθημερινές απόγευμα",
    contact: "ydimou@nea-smyrni.gov",
    avatar: man3,
  },
  {
    id: "p3",
    name: "Maria Mentor",
    focus: "Mentoring νέων σε JavaScript",
    region: "Online / Παγκράτι",
    type: "individual",
    availability: "Remote, απογεύματα",
    contact: "mariamentor@example.com",
    avatar: woman4,
  },
  {
    id: "p4",
    name: "Αντώνης Παπαδόπουλος",
    focus: "Υποστήριξη ηλικιωμένων",
    region: "Περιστέρι, Αθήνα",
    type: "individual",
    availability: "Πρωινά",
    contact: "antonis.pap@example.com",
    avatar: man4,
  },
];

const typeLabel = (type: Person["type"]) =>
  type === "organization" ? "Φορέας" : type === "local" ? "Τοπικές αρχές" : "Ιδιώτης";

export default function PeoplePage() {
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("");

  const filteredPeople = useMemo(() => {
    const query = search.trim().toLowerCase();
    const regionQuery = regionFilter.trim().toLowerCase();
    return people.filter((person) => {
      const matchesQuery =
        !query ||
        person.name.toLowerCase().includes(query) ||
        person.focus.toLowerCase().includes(query);
      const matchesRegion = !regionQuery || person.region.toLowerCase().includes(regionQuery);
      return matchesQuery && matchesRegion;
    });
  }, [search, regionFilter]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/20 via-[#2563eb]/10 to-[#07d195]/25 px-4 pb-24 pt-8">
        <main className="mx-auto max-w-5xl space-y-6 text-[#0f172a]">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[#2563eb]">People</p>
            <h1 className="text-3xl font-semibold">Ενεργή κοινότητα εθελοντών</h1>
            <p className="text-sm text-slate-600">
              Αναζήτησε μέντορες, διοργανωτές και μέλη από ιδιώτες, φορείς ή τοπικές αρχές.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <span aria-hidden>🔍</span>
              <input
                type="search"
                placeholder="Όνομα ή δραστηριότητα"
                className="w-full bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <span aria-hidden>📍</span>
              <input
                type="search"
                placeholder="Περιοχή (π.χ. Νέα Σμύρνη)"
                className="w-full bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
              />
            </label>
          </div>

          <div className="space-y-3">
            {filteredPeople.map((person) => (
              <article
                key={person.id}
                className="rounded-2xl border border-[#2563eb]/20 bg-white/95 p-4 shadow-lg"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#2563eb]/30 bg-white">
                      <Image src={person.avatar} alt={person.name} fill className="object-cover" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[#2563eb]">
                        {typeLabel(person.type)}
                      </p>
                      <h3 className="text-xl font-semibold">{person.name}</h3>
                      <p className="text-sm text-slate-600">{person.focus}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                      <span aria-hidden>📍</span>
                      {person.region}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                      <span aria-hidden>🕒</span>
                      {person.availability}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                      <span aria-hidden>✉️</span>
                      {person.contact}
                    </span>
                  </div>
                </div>
              </article>
            ))}

            {filteredPeople.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#2563eb]/30 bg-white/80 p-6 text-center text-sm text-slate-600 shadow-inner">
                Δεν βρέθηκαν άτομα με αυτά τα κριτήρια. Δοκίμασε άλλη περιοχή ή δραστηριότητα.
              </div>
            )}
          </div>
        </main>
      </div>
      <Navbar />
    </>
  );
}
