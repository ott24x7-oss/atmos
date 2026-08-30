import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Browse",
    price: "Free",
    blurb: "The public gallery. No account required to apply a theme.",
    cta: "Browse themes",
    href: "/themes",
    features: [
      "Live chat preview",
      "Day / night / AMOLED / glass",
      "Official t.me apply links",
      "Save a board after sign-in",
    ],
  },
  {
    name: "Creator",
    price: "$9",
    period: "/mo",
    blurb: "Publish original palettes and keep a public profile.",
    cta: "Start creating",
    href: "/signup",
    highlight: true,
    features: [
      "Unlimited Studio publishes",
      "Auto day / AMOLED / glass variants",
      "Public creator page",
      "Like and rating analytics",
    ],
  },
  {
    name: "Studio",
    price: "$19",
    period: "/mo",
    blurb: "For teams that ship a weekly drop.",
    cta: "Talk to us",
    href: "/signup",
    features: [
      "Everything in Creator",
      "Featured homepage slots",
      "Custom shortname guidance",
      "Priority review",
    ],
  },
];

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <div>
      <h1 className="font-heading text-4xl tracking-tight text-white sm:text-5xl">
        Free to browse. Paid to publish.
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-400">
        Applying a theme never costs money. Creator plans are for people who ship palettes to the
        gallery — same model as a marketplace, not a lock on Telegram itself.
      </p>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {plans.map((p) => (
          <article
            key={p.name}
            className={`rounded-2xl border p-6 ${
              p.highlight
                ? "border-violet-500/50 bg-violet-600/10"
                : "border-white/8 bg-[#12121a]"
            }`}
          >
            <h2 className="font-heading text-xl text-white">{p.name}</h2>
            <p className="mt-3 font-heading text-4xl text-white">
              {p.price}
              {p.period ? (
                <span className="text-base font-normal text-zinc-400">{p.period}</span>
              ) : null}
            </p>
            <p className="mt-2 text-sm text-zinc-400">{p.blurb}</p>
            <ul className="mt-6 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
                  <Check className="mt-0.5 size-4 shrink-0 text-violet-400" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={p.href}
              className={`mt-8 flex h-12 items-center justify-center rounded-full text-sm font-semibold ${
                p.highlight
                  ? "bg-violet-600 text-white hover:bg-violet-500"
                  : "bg-white/10 text-white hover:bg-white/16"
              }`}
            >
              {p.cta}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
