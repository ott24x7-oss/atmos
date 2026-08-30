import { ThemeGrid } from "@/components/ThemeGrid";
import { catalog } from "@/data/themes";

export const metadata = { title: "Desktop Telegram themes" };

export default function DesktopPage() {
  return (
    <div>
      <h1 className="font-heading text-4xl tracking-tight text-white sm:text-5xl">
        Desktop editions
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-400">
        Every Atmos theme ships a widescreen palette — sidebar, chat, and accent tuned for Telegram
        Desktop.
      </p>
      <div className="mt-8">
        <ThemeGrid themes={catalog} />
      </div>
    </div>
  );
}
