import type { Metadata } from "next";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
import { LoadingScreen } from "@/components/animations/LoadingScreen";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Deliberate one-off exception to the Geist/Inter/Space Grotesk rule: used only
 * for the handwritten name accent in the homepage intro teaser, never for body
 * or heading text. */
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Hemanth — Freelance Web App & Mobile App Developer",
  description:
    "Portfolio of Hemanth, a freelance web app and mobile app developer building React and Next.js web apps, Flutter Android/iOS apps, and IoT solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} h-full antialiased [color-scheme:dark]`}
    >
      <body className="min-h-full min-w-0 flex flex-col [overflow-wrap:break-word] [&_button]:touch-manipulation [&_a]:touch-manipulation [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-accent">
        <SmoothScrollProvider />
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
