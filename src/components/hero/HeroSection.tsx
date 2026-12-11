"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { FadeUp, SplitWords } from "@/components/animations/HeroReveal";
import { Navbar } from "@/components/layout/Navbar";
import { PORTRAIT_IMAGE } from "@/constants/images";
import { HeroActions } from "@/components/buttons/HeroActions";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section className="w-full lg:min-h-[min(100svh,64rem)] bg-white flex flex-col overflow-hidden">

      <Navbar />
      <div className="mx-auto flex w-full max-w-[100rem] flex-col lg:flex-1 justify-start lg:justify-between gap-8 px-4 sm:px-6 lg:px-8 py-8 lg:py-4">
        <FadeUp delay={0.18} className="text-center text-[0.88rem] md:text-[0.95rem] font-medium text-black/55">
          <span>👋</span>
          <span className="ml-2">, hi — I&apos;m Hemanth, Building products
            that people love.</span>
        </FadeUp>
        <div
          className="relative isolate w-full min-h-[clamp(12rem,40vw,39rem)]"
        >
          <div className="relative z-1 w-full">
            <h1
              className="text-[clamp(1.25rem,calc((min(100vw,100rem)_-_2rem)/12),12rem)] sm:text-[clamp(2rem,calc((min(100vw,100rem)_-_4rem)/12),12rem)] font-black text-black leading-[0.88] tracking-[-0.03em] select-none w-full text-center whitespace-nowrap"
            >
              <SplitWords text="Web App Developer" delay={0.26} stagger={0.048} />
            </h1>
          </div>
          <div
            className="relative z-3 mt-[0.05em] w-full"
          >
            <h2
              className="text-[clamp(1rem,calc((min(100vw,100rem)_-_2rem)/17.5),12rem)] sm:text-[clamp(2rem,calc((min(100vw,100rem)_-_4rem)/17.5),12rem)] text-transparent [-webkit-text-stroke:1px_black] sm:[-webkit-text-stroke:2px_black] font-black leading-[0.88] tracking-[-0.03em] select-none w-full text-center whitespace-nowrap"
            >
              <SplitWords text="& Mobile App Developer" delay={0.4} stagger={0.052} />
            </h2>
          </div>
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[clamp(-3rem,-2.5vw,-1.5rem)] z-2 aspect-[1261/1247] w-[clamp(210px,42vw,680px)] max-w-full -translate-x-1/2"
            initial={reduced ? { opacity: 0 } : { scale: 1.06, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.38, ease: EXPO_OUT }}
          >
            <Image
              src={PORTRAIT_IMAGE.src}
              alt="Hemanth"
              fill
              className="object-contain object-top"
              priority
              fetchPriority="high"
              placeholder="blur"
              blurDataURL={PORTRAIT_IMAGE.blurDataURL}
              sizes="(max-width: 500px) 210px, (max-width: 1619px) 42vw, 680px"
            />
          </motion.div>

        </div>
        <div className="flex flex-col gap-6">
          <FadeUp delay={0.66} className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <p className="text-[0.95rem] md:text-base font-semibold text-black">
                📍 Tamil Nadu, India
              </p>
              <p className="inline-flex items-center gap-2 rounded-full border border-black/15 px-3 py-1 text-[0.78rem] md:text-[0.82rem] font-semibold text-black">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-green-500" />
                Freelancer · Available for new work
              </p>
            </div>
            <p className="max-w-sm text-[0.82rem] md:text-[0.88rem] font-medium text-black/55 leading-snug">
              I&apos;m a freelance developer building high-performance web apps, mobile apps, and IoT solutions with a focus on design, speed, and user experience.
            </p>
          </FadeUp>

          <HeroActions />

        </div>

      </div>
    </section>
  );
}
