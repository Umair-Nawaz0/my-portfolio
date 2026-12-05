import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://sardar-umair-nawaz-khan.vercel.app";
const title = "Sardar Umair Nawaz Khan — AI Systems & Machine Learning Engineer";
const description =
  "Portfolio of Sardar Umair Nawaz Khan — AI Systems & Machine Learning Engineer specializing in autonomous agents, workflow automation, and high-performance backend architectures.";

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
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}
