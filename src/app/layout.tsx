import type { Metadata } from "next";
import { Geist, Noto_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BenchBox — Better Breaks, Bold Beginnings",
  description:
    "You get them ready for school. BenchBox gets their lunch ready. Warm, 100% pure-vegetarian & Jain school tiffin meals for students aged 7–18 across Delhi NCR.",
  keywords: [
    "BenchBox",
    "school tiffin service",
    "pure vegetarian school meals",
    "Delhi NCR school lunch",
    "SS304 tiffin",
    "Startup India",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${geist.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream text-ink antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
