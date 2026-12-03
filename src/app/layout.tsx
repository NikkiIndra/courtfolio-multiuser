import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CourtFolio — Interactive Multi-User Portfolio & Studio Admin",
  description:
    "Sporty-clean interactive portfolio platform with GSAP ScrollTrigger storytelling, Court Blue 60-30-10 palette, and multi-user customization dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable}`}
    >
      <body className="antialiased selection:bg-[#FACC15] selection:text-[#07255B]">
        {children}
      </body>
    </html>
  );
}
