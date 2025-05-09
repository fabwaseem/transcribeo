import type React from "react";
import "@/app/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Plus_Jakarta_Sans } from "next/font/google";
import Providers from "./providers";
import { Metadata } from "next";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const domain = process.env.NEXT_PUBLIC_APP_URL || "https://transcribeo.com";

export const metadata: Metadata = {
  title: "Transcribeo - YouTube Transcript Generator",
  description:
    "Extract transcripts from any YouTube video, playlist, or entire channel with a single click. Transcribeo processes all videos in your playlists and channels automatically, saving you hours of manual work. Download in SRT, TXT, and DOCX formats.",
  keywords: [
    "YouTube transcript",
    "playlist transcription",
    "channel transcription",
    "bulk video transcripts",
    "YouTube playlist to text",
    "YouTube channel to text",
    "batch video transcription",
    "mass video transcription",
    "YouTube transcript downloader",
    "video content extraction",
    "YouTube subtitle extractor",
    "bulk video to text",
    "YouTube content analysis",
    "multiple video subtitles",
    "YouTube transcript batch processing",
  ],
  authors: [{ name: "Transcribeo Team" }],
  creator: "Transcribeo",
  publisher: "Transcribeo",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(domain),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Transcribeo - YouTube Transcript Generator",
    description:
      "Extract transcripts from any YouTube video, playlist, or entire channel with a single click. Process all videos automatically.",
    url: domain,
    siteName: "Transcribeo",
    images: [
      {
        url: `${domain}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Transcribeo - YouTube Transcript Generator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Transcribeo - YouTube Transcript Generator",
    description:
      "Extract transcripts from any YouTube video, playlist, or entire channel with a single click. Process all videos automatically.",
    images: [`${domain}/twitter-image.png`],
    creator: "@transcribeo",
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
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={jakarta.variable}>
      <body className="font-sans antialiased">
        <Providers>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
