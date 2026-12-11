import { Rye, Roboto_Slab } from "next/font/google";

/** Western display face for the achievements "compendium" reskin only —
 * scoped via CSS variable, never wired into the sitewide Geist/Inter/Space
 * Grotesk stack. */
export const rye = Rye({
  variable: "--font-rye",
  subsets: ["latin"],
  weight: "400",
});

/** Body serif for the parchment dossier — reads on an aged-paper background
 * where the sitewide sans would feel out of place. */
export const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
