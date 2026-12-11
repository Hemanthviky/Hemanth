import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About — Hemanth",
  description:
    "Hemanth N is a freelance web app and mobile app developer with a background in AI & Data Science, building React and Next.js web apps, Flutter mobile apps, and IoT solutions.",
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutSection />
    </main>
  );
}
