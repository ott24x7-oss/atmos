import type { Palette, Platform } from "./types";

export function desktopFrom(p: Palette): Palette {
  return {
    ...p,
    sidebar: p.sidebar ?? shade(p.header, -8),
    sidebarFg: p.sidebarFg ?? p.headerFg,
    unread: p.unread ?? p.accent,
  };
}

export function dayFrom(p: Palette): Palette {
  return {
    bg: "#F4F1EC",
    header: "#FFFFFF",
    headerFg: "#1A1A1E",
    chatBg: "#EDE8E1",
    incoming: "#FFFFFF",
    incomingFg: "#1A1A1E",
    outgoing: p.outgoing,
    outgoingFg: p.outgoingFg,
    accent: p.accent,
    inputBg: "#FFFFFF",
    inputFg: "#1A1A1E",
    hint: "#6B6B74",
    wallpaper: "linear-gradient(180deg, #F7F3EE 0%, #E8E0D6 100%)",
    sidebar: "#F8F6F2",
    sidebarFg: "#1A1A1E",
    unread: p.accent,
  };
}

export function amoledFrom(p: Palette): Palette {
  return {
    ...p,
    bg: "#050506",
    header: "#050506",
    chatBg: "#000000",
    incoming: "#121214",
    inputBg: "#0C0C0E",
    wallpaper: "linear-gradient(180deg, #000000 0%, #050506 100%)",
    sidebar: "#050506",
  };
}

export function glassFrom(p: Palette): Palette {
  return {
    ...p,
    incoming: hexToRgba(p.incoming, 0.55),
    outgoing: hexToRgba(p.outgoing, 0.72),
    header: hexToRgba(p.header, 0.72),
    inputBg: hexToRgba(p.inputBg, 0.55),
    wallpaper: p.wallpaper,
  };
}

export function variantsFrom(night: Palette) {
  const desktopNight = desktopFrom(night);
  const day = dayFrom(night);
  const amoled = amoledFrom(night);
  const glass = glassFrom(night);
  return {
    night: { android: night, desktop: desktopNight },
    day: { android: day, desktop: desktopFrom(day) },
    amoled: { android: amoled, desktop: desktopFrom(amoled) },
    glass: { android: glass, desktop: desktopFrom(glass) },
  } satisfies Record<string, Record<Platform, Palette>>;
}

export function hexToRgba(hex: string, alpha: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function shade(hex: string, amount: number) {
  const { r, g, b } = hexToRgb(hex);
  const clamp = (v: number) => Math.max(0, Math.min(255, v + amount * 2.5));
  return `#${[clamp(r), clamp(g), clamp(b)]
    .map((v) => Math.round(v).toString(16).padStart(2, "0"))
    .join("")}`;
}
