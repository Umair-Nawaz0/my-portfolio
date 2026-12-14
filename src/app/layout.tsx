import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://sardar-umair-nawaz-khan.vercel.app";
const title = "Sardar Umair Nawaz Khan — AI/ML Engineer";
const description =
  "Portfolio of Sardar Umair Nawaz Khan — AI/ML Engineer building Generative AI, RAG and Agentic AI products with LangGraph, FastAPI and Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Sardar Umair Nawaz Khan",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className="bg-white text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}
