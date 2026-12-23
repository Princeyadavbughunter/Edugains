import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Text, Outfit } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSerifText = DM_Serif_Text({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "EDUGAINS | The Financial Office for Promoters and Their Businesses",
  description:
    "We provide integrated advisory solutions across Forex, Trade Finance, FEMA, Banking, and Wealth advisory services.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerifText.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f2f0ed] font-sans text-[#2e323d] selection:bg-[#cdaa67]/30 selection:text-[#1d1d1d]">
        {children}
      </body>
    </html>
  );
}
