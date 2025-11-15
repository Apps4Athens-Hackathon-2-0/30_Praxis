import { prisma } from "@/lib/prisma";
import Navbar from "./components/Navbar";

export default async function Home() {
  const events = await prisma.event.findMany({
    orderBy: {
      date: "asc",
    },
  });

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
        <main className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            AthensMeet
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Discover amazing events in Athens
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event: { id: string; name: string; location: string; date: Date }) => (
            <div
              key={event.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  {event.name}
                </h2>
                <div className="space-y-2">
                  <div className="flex items-start">
                    <span className="text-gray-500 dark:text-gray-400 mr-2">
                      📍
                    </span>
                    <p className="text-gray-700 dark:text-gray-300">
                      {event.location}
                    </p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-gray-500 dark:text-gray-400 mr-2">
                      📅
                    </span>
                    <p className="text-gray-700 dark:text-gray-300">
                      {new Date(event.date).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {events.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No events found. Run the seed script to add sample events.
            </p>
          </div>
        )}
        </main>
      </div>
    </>
  );
}
