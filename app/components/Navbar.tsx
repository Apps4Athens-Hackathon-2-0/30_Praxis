import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-gray-200 bg-white shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo3.png"      
            alt="Volunpeer Logo" 
            width={120}          
            height={32}          
            className="h-8 w-auto" 
          />
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#0f172a] hover:bg-[#2563eb]/10 transition-colors"
          >
            Home
          </Link>
          {/* <Link
            href="/listings"
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#0f172a] hover:bg-[#2563eb]/10 transition-colors"
          >
            Volunteer
          </Link> */}
          <Link
            href="/people"
            className="rounded-full px-4 py-2 text-sm font-semibold text-[#0f172a] hover:bg-[#2563eb]/10 transition-colors"
          >
            Εθελοντές
          </Link>
          <Link
            href="/organizations"
            className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-[#0f172a] hover:bg-[#2563eb]/10 transition-colors"
          >
            Οι δράσεις μου
          </Link>
        </div>
      </div>
    </nav>
  );
}
