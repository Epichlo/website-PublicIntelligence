import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

// Self-hosted, NOT next/font/google: a `next build` that downloads Cormorant and
// JetBrains Mono from the Google Fonts CDN failed a Vercel deploy when that fetch
// flaked. The woff2 files live in ./fonts, so the build never touches the network
// for type and cannot fail on it.
const cormorant = localFont({
  variable: "--font-cormorant",
  display: "swap",
  src: [
    { path: "./fonts/cormorant-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-500-italic.woff2", weight: "500", style: "italic" },
  ],
});

const jetbrainsMono = localFont({
  variable: "--font-jetbrains",
  display: "swap",
  src: [
    { path: "./fonts/jetbrains-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-500.woff2", weight: "500", style: "normal" },
  ],
});

const gothic = localFont({
  variable: "--font-gothic",
  display: "swap",
  src: [
    { path: "./fonts/unifraktur.ttf", weight: "400", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Public Intelligence — The Occult Faraday Cage",
  description:
    "A sovereign AI node contained within physical silicon wards. Zero cloud egress. Bound to hardware you own.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${cormorant.variable} ${jetbrainsMono.variable} ${gothic.variable} dark h-full antialiased selection:bg-[#8B2500] selection:text-[#F4F4F4]`}
    >
      <body className="min-h-full bg-black text-[#F4F4F4]">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
