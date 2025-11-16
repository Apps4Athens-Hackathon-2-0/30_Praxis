import Navbar from "../components/Navbar";

export default function OrganizationsPage() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#07d195]/20 via-[#2563eb]/10 to-[#07d195]/25 px-4 pb-24 pt-8">
        <main className="mx-auto max-w-5xl space-y-4 text-[#0f172a]">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[#2563eb]">Organizations</p>
            <h1 className="text-3xl font-semibold">Οργανισμοί & φορείς</h1>
            <p className="text-sm text-slate-600">
              Η σελίδα οργανισμών θα ανοίξει σύντομα με συνεργαζόμενους φορείς.
            </p>
          </header>
        </main>
      </div>
      <Navbar />
    </>
  );
}
