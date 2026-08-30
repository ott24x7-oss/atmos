"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { catalog } from "@/data/themes";
import type { Theme, User } from "./types";

const KEY = "atmos-store-v1";

type Store = {
  user: User | null;
  likes: string[];
  boards: string[];
  ratings: Record<string, number>;
  customThemes: Theme[];
  ready: boolean;
  signIn: (user: User) => void;
  signOut: () => void;
  toggleLike: (slug: string) => void;
  toggleBoard: (slug: string) => void;
  rate: (slug: string, value: number) => void;
  publishTheme: (theme: Theme) => void;
};

const Ctx = createContext<Store | null>(null);

type Persist = Pick<Store, "user" | "likes" | "boards" | "ratings" | "customThemes">;

const empty: Persist = {
  user: null,
  likes: [],
  boards: [],
  ratings: {},
  customThemes: [],
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Persist>(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...empty, ...JSON.parse(raw) });
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, ready]);

  const value = useMemo<Store>(
    () => ({
      ...state,
      ready,
      signIn: (user) => setState((s) => ({ ...s, user })),
      signOut: () => setState((s) => ({ ...s, user: null })),
      toggleLike: (slug) =>
        setState((s) => ({
          ...s,
          likes: s.likes.includes(slug)
            ? s.likes.filter((x) => x !== slug)
            : [...s.likes, slug],
        })),
      toggleBoard: (slug) =>
        setState((s) => ({
          ...s,
          boards: s.boards.includes(slug)
            ? s.boards.filter((x) => x !== slug)
            : [...s.boards, slug],
        })),
      rate: (slug, value) =>
        setState((s) => ({ ...s, ratings: { ...s.ratings, [slug]: value } })),
      publishTheme: (theme) =>
        setState((s) => ({
          ...s,
          customThemes: [
            theme,
            ...s.customThemes.filter((t) => t.slug !== theme.slug),
          ],
        })),
    }),
    [state, ready],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function useAllThemes() {
  const { customThemes } = useStore();
  return [...customThemes, ...catalog];
}
