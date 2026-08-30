import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-4 py-20 text-center">
      <h1 className="font-heading text-4xl text-white">Page not found</h1>
      <p className="mt-2 text-zinc-400">That route is not part of Atmos.</p>
      <Link
        href="/"
        className="mt-6 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-[#0a0a0f]"
      >
        Go home
      </Link>
    </div>
  );
}
