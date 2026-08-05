import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "AI Tube | Rijo Thomas",
  description:
    "AI Powered Learning Platform developed by Rijo Thomas.",
  keywords: [
    "AI",
    "Machine Learning",
    "Next.js",
    "YouTube",
    "Groq",
    "Firebase",
    "Rijo Thomas",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en"className="dark">
      <body className="bg-black text-white">
        {children}
        <Toaster richColors position="top-right" closeButton />
      </body>
    </html>
  );
}