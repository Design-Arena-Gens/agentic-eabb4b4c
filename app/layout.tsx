import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Storyboard Studio | Script Video Generator",
  description:
    "Design script-driven videos with AI-assisted writing, drag-and-drop storyboarding, and export-ready templates."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-canvas">
      <body className={`${openSans.className} bg-canvas text-accent-strong antialiased`}> 
        <a
          href="#main-content"
          className="skip-link absolute left-4 top-4 z-50 -translate-y-20 rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
