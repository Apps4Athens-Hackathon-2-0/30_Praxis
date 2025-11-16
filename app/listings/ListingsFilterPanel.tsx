"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type ListingWithUser = {
  id: string;
  name: string;
  location: string;
  description: string;
  date: string;
  tags: string | null;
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

type ListingsFilterPanelProps = {
  listings: ListingWithUser[];
};

const normalizeOrganizerType = (type?: string) => {
  const normalized = (type || "").toLowerCase();
  if (normalized.includes("org")) return "organization";
  if (normalized.includes("local")) return "local authorities";
  return "individual";
};

const organizerLabel = (type?: string) => {
  const normalized = normalizeOrganizerType(type);
  if (normalized === "organization") return "Οργανισμός";
  if (normalized === "local authorities") return "Τοπικές αρχές";
  return "Ιδιώτης";
};

const formatDate = (isoDate: string) => {
  const date = new Date(isoDate);
  return date.toLocaleDateString("el-GR", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

const tagList = (tags: string | null) =>
  (tags || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

const calculatePoints = (listing: ListingWithUser) => {
  const organizer = normalizeOrganizerType(listing.user?.type);
  const tagBonus = tagList(listing.tags).length * 5;
  const base =
    organizer === "local authorities" ? 60 : organizer === "organization" ? 55 : 50;
  return base + tagBonus;
};

const organizerOptions = [
  { value: "all", label: "Όλα" },
  { value: "individual", label: "Ιδιώτης" },
  { value: "organization", label: "Οργανισμός" },
  { value: "local authorities", label: "Τοπικές αρχές" },
];

export default function ListingsFilterPanel({ listings }: ListingsFilterPanelProps) {
  const [locationQuery, setLocationQuery] = useState("");
  const [tagQuery, setTagQuery] = useState("");
  const [selectedOrganizerType, setSelectedOrganizerType] = useState("all");

  const filteredListings = useMemo(() => {
    const locationSearch = locationQuery.trim().toLowerCase();
    const tagSearch = tagQuery.trim().toLowerCase();

    return listings.filter((listing) => {
      const matchesLocation = locationSearch
        ? listing.location.toLowerCase().includes(locationSearch)
        : true;

      const parsedTags = tagList(listing.tags).map((tag) => tag.toLowerCase());
      const matchesTag = tagSearch ? parsedTags.some((tag) => tag.includes(tagSearch)) : true;

      const listingOrganizer = normalizeOrganizerType(listing.user?.type);
      const matchesOrganizer =
        selectedOrganizerType === "all" ? true : listingOrganizer === selectedOrganizerType;

      return matchesLocation && matchesTag && matchesOrganizer;
    });
  }, [listings, locationQuery, selectedOrganizerType, tagQuery]);

  return (
    <section className="space-y-5">
      <div className="rounded-[1.5rem] border border-[#2563eb]/20 bg-white/90 shadow-lg">
        <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[#2563eb]">Ανακάλυψε</p>
            <h2 className="text-2xl font-semibold text-[#0f172a]">Όλες οι εθελοντικές ευκαιρίες</h2>
            <p className="text-sm text-slate-600">
              Χρησιμοποίησε τα φίλτρα για να βρεις γρήγορα δράσεις που σου ταιριάζουν.
            </p>
          </div>
          <span className="inline-flex items-center justify-center rounded-full bg-[#2563eb]/10 px-4 py-2 text-xs font-semibold text-[#0f172a]">
            Εμφανίζονται {filteredListings.length} από {listings.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 px-5 py-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.3em] text-[#2563eb]">Τοποθεσία</p>
                <h3 className="text-lg font-semibold text-[#0f172a]">Αναζήτηση ανά περιοχή</h3>
              </div>
              <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl">
                📍
              </span>
            </div>
            <label
              htmlFor="location-search"
              className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-inner"
            >
              <span aria-hidden className="text-lg">
                🔍
              </span>
              <input
                id="location-search"
                type="search"
                placeholder="Αθήνα, Κουκάκι, στάση μετρό..."
                className="w-full bg-transparent text-sm text-[#0f172a] placeholder:text-slate-400 focus:outline-none"
                value={locationQuery}
                onChange={(event) => setLocationQuery(event.target.value)}
              />
            </label>
            <p className="mt-2 text-xs text-slate-500">Ιδανικό για γειτονιές ή ταχυδρομικούς κώδικες.</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.3em] text-[#2563eb]">Διοργανωτής</p>
                <h3 className="text-lg font-semibold text-[#0f172a]">Τύπος διοργανωτή</h3>
              </div>
              <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg">
                🧭
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {organizerOptions.map((option) => {
                const isActive = selectedOrganizerType === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSelectedOrganizerType(option.value)}
                    className={`rounded-full border px-3 py-2 text-center text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#2563eb] bg-gradient-to-r from-[#2563eb] to-[#07d195] text-white shadow"
                        : "border-slate-200 bg-white text-[#0f172a] hover:border-[#2563eb]/50"
                    }`}
                    >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-slate-500">Επίλεξε κατηγορία διοργανωτή που προτιμάς.</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.3em] text-[#2563eb]">Ετικέτες</p>
                <h3 className="text-lg font-semibold text-[#0f172a]">Βρες ανά θέμα</h3>
              </div>
              <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg">
                🏷️
              </span>
            </div>
            <label
              htmlFor="tag-search"
              className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-inner"
            >
              <span aria-hidden className="text-lg">
                🔎
              </span>
              <input
                id="tag-search"
                type="search"
                placeholder="Καθαρισμός, τεχνολογία, εκπαίδευση..."
                className="w-full bg-transparent text-sm text-[#0f172a] placeholder:text-slate-400 focus:outline-none"
                value={tagQuery}
                onChange={(event) => setTagQuery(event.target.value)}
              />
            </label>
            <p className="mt-2 text-xs text-slate-500">
              Ψάχνουμε σε όλες τις ετικέτες και λέξεις-κλειδιά των διοργανωτών.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filteredListings.map((listing) => {
          const tags = tagList(listing.tags);
          const organizer = organizerLabel(listing.user?.type);

          return (
            <Link
              key={listing.id}
              href={`/listings/${listing.id}`}
              className="block rounded-[1.25rem] border border-[#2563eb]/15 bg-white/95 p-4 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <p className="text-[0.65rem] uppercase tracking-[0.3em] text-[#2563eb]">{organizer}</p>
                  <h3 className="text-xl font-semibold text-[#0f172a]">{listing.name}</h3>
                  <p className="text-sm text-slate-600">
                    {listing.description?.trim() ||
                      "Έλα μαζί μας για να ενώσουμε δυνάμεις και να αφήσουμε θετικό αποτύπωμα στις γειτονιές της Αθήνας."}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                    <span aria-hidden>📍</span>
                    {listing.location}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                    <span aria-hidden>🗓️</span>
                    {formatDate(listing.date)}
                  </span>
                </div>
              </div>

              {tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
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

              <div className="mt-4 flex justify-end">
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#3eb8c7] to-[#07d195] px-4 py-2 text-xs font-semibold text-white shadow">
                  <span aria-hidden>⭐</span>
                  {calculatePoints(listing)} πόντοι
                </span>
              </div>
            </Link>
          );
        })}

        {filteredListings.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#2563eb]/40 bg-white/80 p-6 text-center text-sm text-slate-600 shadow-inner">
            <p className="font-semibold text-[#0f172a]">Δεν υπάρχουν αποτελέσματα με αυτά τα φίλτρα.</p>
            <p>Δοκίμασε να καθαρίσεις κάποιο φίλτρο ή να αναζητήσεις κοντινή περιοχή.</p>
          </div>
        )}
      </div>
    </section>
  );
}
