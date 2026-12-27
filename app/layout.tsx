import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mithran Mohanraj",
  description: "Personal portfolio and blog of Mithran Mohanraj.",
};

export const viewport: Viewport = {
  themeColor: "#efe9dc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${serifFont.variable} ${bodyFont.variable} scroll-smooth`}
    >
      <body className="min-h-dvh bg-[#efe9dc] font-body text-[#231320] antialiased selection:bg-[#8f1b18] selection:text-[#f7f2e7]">
        {children}
      </body>
    </html>
  );
}
