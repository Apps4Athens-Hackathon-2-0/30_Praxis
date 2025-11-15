"use client";

import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import PraxisLogo from "../local_data/image.png";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#2563eb]/20 bg-white/85 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] backdrop-blur dark:border-[#07d195]/30 dark:bg-gray-900/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={PraxisLogo}
            alt="Praxis logo"
            className="h-20 w-20 rounded-full object-contain"
          />
        </Link>

        <div className="flex items-center gap-4">
          {status === "loading" ? (
            <div className="text-[#5c4763] dark:text-gray-400">Loading...</div>
          ) : session ? (
            <>
              <span className="text-[#0f2a5f] dark:text-gray-300">
                {session.user?.name || session.user?.email}
              </span>
              <button
                onClick={() => signOut()}
                className="rounded-lg px-4 py-2 font-semibold text-white shadow transition-opacity hover:opacity-90"
                style={{
                  backgroundImage:
                    "linear-gradient(125deg, rgba(183,55,255,0.95) 0%, rgba(147,51,234,0.9) 50%, rgba(37,99,235,0.95) 100%)",
                }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/signin"
                className="rounded-lg px-5 py-2 font-semibold text-white shadow transition-opacity hover:opacity-90"
                style={{
                  backgroundImage:
                    "linear-gradient(120deg, rgba(7,209,149,0.95) 0%, rgba(7,209,149,0.88) 55%, rgba(37,99,235,0.95) 100%)",
                }}
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="rounded-lg px-5 py-2 font-semibold text-white shadow transition-opacity hover:opacity-90"
                style={{
                  backgroundImage:
                    "linear-gradient(120deg, rgba(37,99,235,0.95) 0%, rgba(46,120,255,0.9) 55%, rgba(7,209,149,0.9) 100%)",
                }}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
