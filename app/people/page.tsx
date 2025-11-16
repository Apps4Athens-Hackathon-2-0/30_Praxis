import Navbar from "../components/Navbar";

export default function PeoplePage() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/20 via-[#2563eb]/10 to-[#07d195]/25 px-4 pb-24 pt-8">
        <main className="mx-auto max-w-5xl space-y-4 text-[#0f172a]">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[#2563eb]">People</p>
            <h1 className="text-3xl font-semibold">Ενεργή κοινότητα Volunpeer</h1>
            <p className="text-sm text-slate-600">
              Η ενότητα με τα προφίλ εθελοντών θα είναι σύντομα διαθέσιμη.
            </p>
          </header>
        </main>
      </div>
      <Navbar />
    </>
  );
}
