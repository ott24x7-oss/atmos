import Image from "next/image";
import { Phone, Send, Video } from "lucide-react";
import { overlayFor } from "@/lib/photo";
import type { Palette, Platform, Variant } from "@/lib/types";

const THREAD = [
  { from: "in" as const, text: "Did you try the new look yet?" },
  { from: "out" as const, text: "Just applied it. The bubbles feel right." },
  { from: "in" as const, text: "Wallpaper is quieter than I expected — in a good way." },
  { from: "out" as const, text: "Night variant is the one I keep." },
];

type Props = {
  palette: Palette;
  platform: Platform;
  name?: string;
  compact?: boolean;
  image?: string;
  variant?: Variant;
};

export function ThemePreview({
  palette: p,
  platform,
  name = "Atmos",
  compact = false,
  image,
  variant = "night",
}: Props) {
  if (platform === "desktop") {
    return (
      <div
        className={`overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.45)] ${
          compact ? "h-56" : "h-[420px]"
        }`}
        style={{ background: p.bg }}
      >
        <div className="flex h-full">
          <aside
            className="hidden w-[34%] shrink-0 flex-col border-r border-white/5 sm:flex"
            style={{ background: p.sidebar ?? p.header, color: p.sidebarFg ?? p.headerFg }}
          >
            <div className="border-b border-white/5 px-3 py-3 text-[11px] font-medium opacity-80">
              Chats
            </div>
            {["Atelier", "Hana", "Signal"].map((chat, i) => (
              <div
                key={chat}
                className="flex items-center gap-2 px-3 py-2.5"
                style={{ background: i === 0 ? "rgba(255,255,255,0.06)" : "transparent" }}
              >
                <span
                  className="grid size-8 place-items-center rounded-full text-[10px] font-semibold"
                  style={{ background: p.accent, color: p.outgoingFg }}
                >
                  {chat[0]}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-medium">{chat}</p>
                  <p className="truncate text-[10px] opacity-60">last message…</p>
                </div>
              </div>
            ))}
          </aside>
          <ChatPane
            palette={p}
            name={name}
            compact={compact}
            wide
            image={image}
            variant={variant}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.5)] ${
        compact ? "h-[320px] w-full" : "h-[560px] w-[280px] max-w-full"
      }`}
      style={{ background: p.bg }}
    >
      <ChatPane palette={p} name={name} compact={compact} image={image} variant={variant} />
    </div>
  );
}

function ChatPane({
  palette: p,
  name,
  compact,
  wide = false,
  image,
  variant,
}: {
  palette: Palette;
  name: string;
  compact: boolean;
  wide?: boolean;
  image?: string;
  variant: Variant;
}) {
  return (
    <div className="flex h-full min-w-0 flex-1 flex-col">
      <header
        className="relative z-10 flex items-center gap-2 px-3 py-2.5"
        style={{ background: p.header, color: p.headerFg }}
      >
        <span
          className="grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-semibold"
          style={{ background: p.accent, color: p.outgoingFg }}
        >
          {name.slice(0, 1)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium">{name}</p>
          <p className="text-[10px] opacity-60">last seen recently</p>
        </div>
        <Video className="size-4 opacity-80" aria-hidden />
        <Phone className="size-4 opacity-80" aria-hidden />
      </header>
      <div className="relative flex flex-1 flex-col justify-end gap-2 overflow-hidden px-3 py-3">
        {image ? (
          image.includes("images.unsplash.com") ? (
            <Image
              src={image}
              alt=""
              fill
              sizes={wide ? "420px" : "280px"}
              className="object-cover"
              priority={!compact}
            />
          ) : (
            // Studio pastes can be any host; skip the optimizer.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          )
        ) : (
          <div className="absolute inset-0" style={{ background: p.wallpaper }} />
        )}
        <div className="absolute inset-0" style={{ background: overlayFor[variant] }} />
        {THREAD.slice(compact ? 2 : 0).map((m) => (
          <div
            key={m.text}
            className={`relative z-10 max-w-[86%] rounded-2xl px-3 py-2 text-[12px] leading-relaxed ${
              m.from === "out" ? "ml-auto rounded-br-md" : "rounded-bl-md"
            }`}
            style={
              m.from === "out"
                ? { background: p.outgoing, color: p.outgoingFg }
                : { background: p.incoming, color: p.incomingFg }
            }
          >
            {m.text}
          </div>
        ))}
      </div>
      <div
        className="relative z-10 flex items-center gap-2 px-3 py-2.5"
        style={{ background: p.header }}
      >
        <div
          className={`min-w-0 flex-1 rounded-full px-3 ${wide ? "py-2" : "py-1.5"} text-[12px]`}
          style={{ background: p.inputBg, color: p.hint }}
        >
          Message
        </div>
        <span
          className="grid size-9 place-items-center rounded-full"
          style={{ background: p.accent, color: p.outgoingFg }}
        >
          <Send className="size-3.5" aria-hidden />
        </span>
      </div>
    </div>
  );
}
