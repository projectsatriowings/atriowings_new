import type { Metadata } from "next";
import { Nunito, Rubik } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://atriowings.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Atriowings Technologies | Web Development & Digital Marketing",
    template: "%s | Atriowings Technologies",
  },
  description:
    "Atriowings Technologies delivers expert web development, SEO, digital marketing, product design, and multimedia services to help your business grow.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Atriowings Technologies | Web Development & Digital Marketing",
    description:
      "Atriowings Technologies delivers expert web development, results-driven digital marketing, and creative product design services.",
    url: siteUrl,
    siteName: "Atriowings Technologies",
    images: [{ url: "/img/og-image.png", width: 1200, height: 630, alt: "Atriowings Technologies" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atriowings Technologies | Web Development & Digital Marketing",
    description:
      "Atriowings Technologies delivers expert web development, SEO, and digital marketing services.",
    images: ["/img/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${nunito.variable} ${rubik.variable}`}>
      <body className="min-h-screen bg-white text-slate-800 antialiased selection:bg-[#06a3da]/20 selection:text-[#091e3e]">
        {children}
      </body>
    </html>
  );
}
