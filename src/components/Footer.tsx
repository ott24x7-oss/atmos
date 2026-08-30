import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-zinc-500">
          Atmos — original palettes for Telegram. Preview live, apply through an official{" "}
          <span className="text-zinc-300">t.me/addtheme</span> link.
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400" aria-label="Footer">
          <Link href="/themes" className="hover:text-white">
            Themes
          </Link>
          <Link href="/pricing" className="hover:text-white">
            Pricing
          </Link>
          <Link href="/privacy" className="hover:text-white">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-white">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
