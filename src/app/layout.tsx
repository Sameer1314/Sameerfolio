import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Noto_Sans_JP,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/core/SmoothScroll";
import CustomCursor from "@/components/core/CustomCursor";
import FloatingDock from "@/components/core/FloatingDock";

const syne = Syne({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-syne",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-space",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-noto-jp",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Sameer Shivagan portfolio",
  description:
    "Minimalist black-and-white editorial manga & 3D physical book portfolio of Sameer Shivagan — Full-Stack Web Developer & Enterprise SAP Executive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${spaceGrotesk.variable} ${notoSansJp.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans-editorial bg-[#FAF9F6] text-[#111315] antialiased"
      >
        <SmoothScroll>
          <CustomCursor />
          {children}
          <FloatingDock />
        </SmoothScroll>
      </body>
    </html>
  );
}
