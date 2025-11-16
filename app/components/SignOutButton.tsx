"use client";

import { signOut } from "next-auth/react";

type SignOutButtonProps = {
  label: string;
  className?: string;
};

export default function SignOutButton({ label, className }: SignOutButtonProps) {
  return (
    <button
      type="button"
      onClick={() => signOut()}
      className={`rounded-full bg-gradient-to-r from-[#2563eb] via-[#3eb8c7] to-[#07d195] px-4 py-2 text-sm font-semibold text-white shadow transition-transform hover:scale-[1.02] ${className || ""}`}
    >
      {label}
    </button>
  );
}
