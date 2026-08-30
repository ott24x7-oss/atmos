import { StudioClient } from "@/components/StudioClient";

export const metadata = { title: "Studio" };

export default function StudioPage() {
  return (
    <div>
      <h1 className="font-heading text-4xl tracking-tight text-white">Studio</h1>
      <p className="mt-3 max-w-2xl text-zinc-400">
        Tune the live chat, then publish. Day, night, AMOLED, and glass variants are generated from
        your night palette. Apply still happens inside Telegram after you set a shortname.
      </p>
      <div className="mt-8">
        <StudioClient />
      </div>
    </div>
  );
}
