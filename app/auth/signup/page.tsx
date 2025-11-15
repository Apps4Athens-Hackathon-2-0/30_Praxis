"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignUp() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      setLoading(false);

      if (result?.error) {
        setError("Account created but sign in failed");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setError("Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#2563eb]/15 via-[#07d195]/35 to-[#2563eb]/10 p-4 text-[#1f1f1f]">
      <div className="mx-auto w-full max-w-md rounded-3xl border-2 border-[#02997c]/60 bg-white/95 px-8 py-12 shadow-2xl backdrop-blur-md">
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="rounded-full border border-[#02997c]/30 bg-[#e6fff6] p-3 text-2xl shadow">
            🌿
          </div>
          <p className="text-3xl font-light tracking-[0.45em] uppercase text-[#0f2f4c]">Praxis</p>
        </div>
        <h1 className="mb-6 text-center text-2xl font-black">Create Account</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-semibold lowercase">
              name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-2xl bg-[#d9d9d9] px-4 py-3 text-lg font-semibold text-[#1f1f1f]"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold lowercase">
              e-mail
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-2xl bg-[#d9d9d9] px-4 py-3 text-lg font-semibold text-[#1f1f1f]"
              placeholder="your@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold lowercase">
              password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full rounded-2xl bg-[#d9d9d9] px-4 py-3 text-lg font-semibold text-[#1f1f1f]"
              placeholder="Create a password"
            />
          </div>

          {error && (
            <div className="rounded-2xl bg-red-300/60 px-4 py-3 text-center text-red-900">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#b4d8cf] py-3 text-lg font-semibold text-[#1f1f1f] hover:bg-[#a9d0c7]"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm font-semibold text-[#4c1d95]">
          Or continue with
        </div>
        <div className="mt-4 flex gap-4">
          <button className="flex-1 rounded-2xl bg-white py-3 text-lg font-semibold shadow">
            G
          </button>
          <button className="flex-1 rounded-2xl bg-white py-3 text-lg font-semibold shadow">
            f
          </button>
        </div>

        <div className="mt-6 text-center text-sm font-semibold">
          Already have an account?{" "}
          <Link href="/auth/signin" className="text-[#1f1f1f] underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
