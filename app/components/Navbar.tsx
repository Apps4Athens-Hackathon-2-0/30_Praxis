"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-gray-200 bg-white shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-gray-900">🌿</span>
        </Link>

        <div className="flex items-center gap-2">
          {status === "loading" ? (
            <div className="text-gray-500">Loading...</div>
          ) : session ? (
            <>
              <Link href="/profile" className="text-gray-900 hover:text-gray-600 transition-colors">
                {session.user?.name || session.user?.email}
              </Link>
              <button
                onClick={() => signOut()}
                className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/signin"
                className="rounded-full px-6 py-2 font-semibold text-[#2563eb] bg-white border-1 border-[#2563eb] hover:bg-[#2563eb]/5 transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="rounded-full px-6 py-2 font-semibold text-[#07d195] bg-white border-1 border-[#07d195] hover:bg-[#07d195]/5 transition-all"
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
