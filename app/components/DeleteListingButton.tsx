"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteListingButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onClick = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await fetch(`/api/listings/${id}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-auto inline-flex items-center justify-center rounded-full border border-[#fca5a5] bg-[#fef2f2] px-2 py-1 text-[11px] font-semibold text-[#b91c1c] shadow hover:bg-[#fee2e2] disabled:opacity-50"
    >
      {loading ? "Διαγραφή..." : "Διαγραφή"}
    </button>
  );
}


