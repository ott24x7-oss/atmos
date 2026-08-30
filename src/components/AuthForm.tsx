"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { slugify } from "@/lib/format";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const { signIn } = useStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    setLoading(true);
    const displayName = name.trim() || email.split("@")[0];
    signIn({
      email,
      username: slugify(displayName) || "creator",
      displayName,
      plan: mode === "signup" ? "creator" : "free",
    });
    router.push("/dashboard");
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-md space-y-4">
      {mode === "signup" ? (
        <div>
          <label htmlFor="name" className="block text-sm text-zinc-300">
            Display name
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className="mt-1 h-12 w-full rounded-xl border border-white/10 bg-[#12121a] px-4 text-[16px] text-white outline-none focus:border-violet-500"
          />
        </div>
      ) : null}
      <div>
        <label htmlFor="email" className="block text-sm text-zinc-300">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          className="mt-1 h-12 w-full rounded-xl border border-white/10 bg-[#12121a] px-4 text-[16px] text-white outline-none focus:border-violet-500"
        />
      </div>
      <p className="text-xs leading-relaxed text-zinc-500">
        Demo auth lives in this browser only. Connect Supabase or Clerk before production.
      </p>
      {error ? (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={loading}
        className="flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-violet-600 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
      >
        {loading ? "Opening studio…" : mode === "signup" ? "Create account" : "Sign in"}
      </button>
    </form>
  );
}
