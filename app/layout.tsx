import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { SHOP } from "@/lib/shop";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

const sans = Manrope({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: `${SHOP.name} — onlayn rezerv`,
    template: `%s · ${SHOP.name}`,
  },
  description: `${SHOP.tagline} Saç və saqqal üçün onlayn rezerv, ödəniş salonda.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c0a09",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="az"
      className={`${display.variable} ${sans.variable} h-full scroll-smooth`}
    >
      <body className="min-h-dvh min-h-[100dvh] flex flex-col overflow-x-clip bg-stone-950 font-sans text-stone-100 antialiased touch-manipulation">
        <Header />
        <main className="flex min-h-0 flex-1 flex-col pb-[max(5.5rem,calc(env(safe-area-inset-bottom,0px)+4.5rem))]">
          {children}
        </main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
