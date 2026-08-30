import type { Metadata } from "next";
import { Outfit, Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Atmos — Telegram themes you can preview live",
    template: "%s · Atmos",
  },
  description:
    "A curated marketplace of original Telegram themes. Preview any look in a live chat mock, then apply it through an official t.me link. Creators publish palettes from Studio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <StoreProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6">
            {children}
          </main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
