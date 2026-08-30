"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";

const links = [
  { href: "/themes", label: "Browse" },
  { href: "/desktop", label: "Desktop" },
  { href: "/pricing", label: "Pricing" },
  { href: "/studio", label: "Studio" },
];

export function Header() {
  const path = usePathname();
  const { user, signOut } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0a0a0f]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-white">
          <span className="grid size-8 place-items-center rounded-lg bg-violet-600 text-[13px] font-semibold">
            A
          </span>
          <span className="font-heading text-lg tracking-tight">Atmos</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-2 text-sm transition-colors duration-200 ${
                path.startsWith(l.href)
                  ? "bg-white/8 text-white"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                {user.displayName}
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm text-zinc-400 hover:text-white"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:text-white"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
              >
                Start creating
              </Link>
            </>
          )}
        </div>
        <button
          type="button"
          className="grid size-11 cursor-pointer place-items-center rounded-lg text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/8 px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-zinc-200 hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={user ? "/dashboard" : "/signup"}
              onClick={() => setOpen(false)}
              className="rounded-lg bg-violet-600 px-3 py-3 text-center text-sm font-medium text-white"
            >
              {user ? "Dashboard" : "Start creating"}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
