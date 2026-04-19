import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/components/LanguageContext";

export const metadata: Metadata = {
  title: "Hackathon-in-a-Box",
  description: "Generate a complete hackathon experience in minutes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-gray-950">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
