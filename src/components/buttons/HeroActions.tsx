"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { TechIcon } from "@/components/icons/TechIcon";
import { HERO_TECH_STACK } from "@/data/hero";
import { FadeUp } from "@/components/animations/HeroReveal";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroActions() {
  const reduced = useReducedMotion();
  return (
    <FadeUp delay={0.8} className="relative flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4 sm:flex-wrap">
            <motion.a
              href="#work"
              className="group relative overflow-hidden flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-black text-white text-[0.88rem] font-semibold tracking-wide select-none"
              style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.08) inset, 0 8px 32px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.18)" }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 0 1px rgba(255,255,255,0.12) inset, 0 12px 40px rgba(0,0,0,0.32), 0 0 28px rgba(0,0,0,0.14)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <span className="relative z-10">View Projects</span>
              <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-lg bg-white/10 group-hover:bg-white/20 transition-colors duration-200">
                <ArrowUpRight aria-hidden className="h-3 w-3" />
              </span>
            </motion.a>
            <motion.div
              className="hidden sm:flex items-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease: EXPO_OUT }}
            >
              <div className="relative flex items-start justify-center w-[1.35rem] h-[2.1rem] rounded-full border-[1.5px] border-black/25">
                <motion.span
                  className="w-[3px] h-[6px] rounded-full bg-black/40 mt-[5px]"
                  animate={reduced ? undefined : { y: [0, 7, 0], opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
            <motion.a
              href="#contact"
              className="group relative overflow-hidden flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-black text-[0.88rem] font-semibold tracking-wide select-none bg-white"
              style={{ boxShadow: "0 0 0 1.5px rgba(0,0,0,0.12) inset, 0 4px 16px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.06)" }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 0 1.5px rgba(0,0,0,0.2) inset, 0 8px 28px rgba(0,0,0,0.11)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-black/[0.04] to-transparent" />
              <span className="relative z-10">Let&apos;s Talk</span>
              <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-lg bg-black/[0.05] group-hover:bg-black/[0.09] transition-colors duration-200">
                <span className="relative flex h-2 w-2">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
              </span>
            </motion.a>
            <div className="flex w-fit max-w-full flex-wrap self-center sm:basis-auto 2xl:absolute 2xl:right-0 items-center gap-3 px-4 py-2 rounded-full border border-black/10 bg-black/[0.03]">
              {HERO_TECH_STACK.map((tech, i) => (
                <span key={tech} className="flex items-center gap-3">
                  <TechIcon name={tech} size="sm" variant="plain" />
                  {i < HERO_TECH_STACK.length - 1 && <span className="w-px h-3 bg-black/15 inline-block" />}
                </span>
              ))}
            </div>
          </FadeUp>
  );
}
