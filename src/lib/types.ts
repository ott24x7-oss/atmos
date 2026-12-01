export const VARIANTS = ["night", "day", "amoled", "glass"] as const;
export type Variant = (typeof VARIANTS)[number];

export const PLATFORMS = ["android", "desktop"] as const;
export type Platform = (typeof PLATFORMS)[number];

export type Palette = {
  bg: string;
  header: string;
  headerFg: string;
  chatBg: string;
  incoming: string;
  incomingFg: string;
  outgoing: string;
  outgoingFg: string;
  accent: string;
  inputBg: string;
  inputFg: string;
  hint: string;
  wallpaper: string;
  sidebar?: string;
  sidebarFg?: string;
  unread?: string;
};

export type ThemeAuthor = {
  username: string;
  displayName: string;
};

export type Theme = {
  slug: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  author: ThemeAuthor;
  addTheme: string;
  image: string;
  featured?: boolean;
  views: number;
  likes: number;
  rating: number;
  ratingsCount: number;
  createdAt: string;
  platforms: Platform[];
  variants: Record<Variant, Record<Platform, Palette>>;
};

export type User = {
  email: string;
  username: string;
  displayName: string;
  plan: "free" | "creator" | "studio";
};

export type Category = {
  slug: string;
  name: string;
  blurb: string;
};
