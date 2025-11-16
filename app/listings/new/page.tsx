"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
 

export default function NewListingPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const body: any = { name, location, description };
      if (tags.trim()) body.tags = tags.trim();
      if (date || time) {
        const iso = new Date(`${date || new Date().toISOString().slice(0,10)}T${time || "00:00"}`).toISOString();
        body.date = iso;
      }
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const dataRes = await res.json();
      if (!res.ok) {
        setError(dataRes.error || "Κάτι πήγε στραβά");
        setLoading(false);
        return;
      }
      setLoading(false);
      router.push("/");
      router.refresh();
    } catch {
      setError("Κάτι πήγε στραβά");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#2563eb]/15 via-[#07d195]/35 to-[#2563eb]/10 p-4 text-[#1f1f1f]">
      <div className="mx-auto w-full max-w-md rounded-3xl border-2 border-[#02997c]/60 bg-white/95 px-8 py-12 shadow-2xl backdrop-blur-md">
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="rounded-full border border-[#02997c]/30 bg-[#e6fff6] p-3 text-2xl shadow">🌿</div>
          <p className="text-3xl font-light tracking-[0.45em] uppercase text-[#0f2f4c]">Volunpeer</p>
        </div>
        <h1 className="mb-6 text-center text-2xl font-black">Δημιουργία Εκδήλωσης</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-semibold">Όνομα</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-2xl bg-white border border-gray-300 px-3 py-2 text-base font-semibold text-[#1f1f1f]"
              placeholder="Όνομα εκδήλωσης"
            />
          </div>
          <div>
            <label htmlFor="location" className="mb-1 block text-sm font-semibold">Τοποθεσία</label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="w-full rounded-2xl bg-white border border-gray-300 px-3 py-2 text-base font-semibold text-[#1f1f1f]"
              placeholder="Τοποθεσία"
            />
          </div>
          <div>
            <label htmlFor="description" className="mb-1 block text-sm font-semibold">Περιγραφή</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="w-full rounded-2xl bg-white border border-gray-300 px-3 py-2 text-base font-semibold text-[#1f1f1f]"
              placeholder="Περιγράψτε την εκδήλωση"
            />
          </div>
          <div>
            <label htmlFor="tags" className="mb-1 block text-sm font-semibold">Ετικέτες</label>
            <input
              id="tags"
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full rounded-2xl bg-white border border-gray-300 px-3 py-2 text-base font-semibold text-[#1f1f1f]"
              placeholder="Προαιρετικές ετικέτες"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className="mb-1 block text-sm font-semibold">Ημερομηνία</label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-2xl bg-white border border-gray-300 px-3 py-2 text-base font-semibold text-[#1f1f1f]"
              />
            </div>
            <div>
              <label htmlFor="time" className="mb-1 block text-sm font-semibold">Ώρα</label>
              <input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-2xl bg-white border border-gray-300 px-3 py-2 text-base font-semibold text-[#1f1f1f]"
              />
            </div>
          </div>
          {error && (
            <div className="rounded-2xl bg-red-300/60 px-4 py-3 text-center text-red-900">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#b4d8cf] py-3 text-center text-lg font-semibold text-[#1f1f1f] hover:bg-[#a9d0c7]"
          >
            {loading ? "Δημιουργία..." : "Δημιουργία εκδήλωσης"}
          </button>
        </form>
      </div>
    </div>
  );
}
