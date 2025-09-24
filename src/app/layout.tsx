import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dual Citizenship Rights - Advocacy Platform for Indian Diaspora",
    template: "%s | DualCitizenshipRights"
  },
  description: "Join 15+ million OCI holders advocating for dual citizenship rights. Connect, share experiences, support legislative change, and build a stronger voice for the Indian diaspora community worldwide.",
  keywords: ["dual citizenship", "Indian diaspora", "OCI", "overseas citizen of India", "immigration rights", "Indian citizenship", "NRI", "PIO", "citizenship advocacy"],
  authors: [{ name: "Dual Citizenship Rights Team" }],
  creator: "Dual Citizenship Rights",
  publisher: "Dual Citizenship Rights",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dualcitizenshiprights.com",
    title: "Dual Citizenship Rights - Advocacy Platform for Indian Diaspora",
    description: "Join 15+ million OCI holders advocating for dual citizenship rights. Connect, share experiences, support legislative change.",
    siteName: "DualCitizenshipRights",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dual Citizenship Rights - Advocacy Platform for Indian Diaspora",
    description: "Join 15+ million OCI holders advocating for dual citizenship rights. Connect, share experiences, support legislative change.",
    creator: "@dualcitizenshiprights",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
