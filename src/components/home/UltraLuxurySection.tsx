"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { LuArrowRight as ArrowRight } from "react-icons/lu";
import { IoDiamondOutline as LuxuryDiamond } from "react-icons/io5";
import Button from "../ui/Button";
import EnquiryButton from "../ui/EnquiryButton";
import { ultraLuxuryProducts } from "@/data/ultraLuxuryData";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

const GRID_VARIANTS = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const makeCardVariants = (fromLeft: boolean, reduced: boolean | null) => ({
  hidden: reduced
    ? { opacity: 0 }
    : {
        opacity: 0,
        x: fromLeft ? -18 : 18,
        y: 12,
      },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.48,
      ease: LUXURY_EASE,
    },
  },
});

const FEATURED_HOME_IDS = new Set([
  "royal-blue-crystal-island",
  "champagne-light-yellow-island",
]);

export default function UltraLuxurySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const featuredProducts = ultraLuxuryProducts.filter((p) =>
    FEATURED_HOME_IDS.has(p.id)
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const subtleParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-14, 14]
  );

  return (
    <section
      id="ultra-luxury"
      ref={sectionRef}
      aria-labelledby="ultra-luxury-heading"
      className="relative overflow-x-clip bg-[#F4ECE0] py-16 sm:py-20 lg:py-24"
    >
      {/* 1. Warm Ivory Marble Base + Champagne-Gold Veining */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <div
          className="absolute inset-0 bg-top bg-repeat-y opacity-90 md:hidden"
          style={{
            backgroundImage: "url('/assets/collections/ivory-marble-wall.jpg')",
            backgroundSize: "100% auto",
          }}
        />
        <Image
          src="/assets/collections/ivory-marble-wall.jpg"
          alt=""
          fill
          loading="lazy"
          quality={90}
          sizes="100vw"
          className="hidden object-cover object-center opacity-90 md:block"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 84% 58% at 50% 48%, rgba(255,250,236,0.46) 0%, rgba(244,236,224,0.24) 62%, rgba(244,236,224,0.3) 100%)",
          }}
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-45 md:opacity-35"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ultraGoldVein" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C5A15A" stopOpacity="0" />
              <stop offset="50%" stopColor="#C5A15A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#A6823F" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-30,210 C220,150 320,285 570,220"
            fill="none"
            stroke="url(#ultraGoldVein)"
            strokeWidth="1.4"
          />
          <path
            d="M880,680 C1100,620 1270,515 1480,450"
            fill="none"
            stroke="url(#ultraGoldVein)"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/* 2. Bottom-Left Edge-Locked Emerald Corner Curve */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <svg
          viewBox="0 0 420 240"
          className="absolute bottom-0 left-0 h-[72px] w-[124px] sm:h-[120px] sm:w-[204px] lg:h-[180px] lg:w-[315px] xl:h-[205px] xl:w-[360px]"
          fill="none"
        >
          <defs>
            <linearGradient id="ultraEmeraldBL" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0A2B22" />
              <stop offset="60%" stopColor="#103D30" />
              <stop offset="100%" stopColor="#1B5645" />
            </linearGradient>
            <linearGradient id="ultraGoldBL" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#C5A15A" />
              <stop offset="50%" stopColor="#F1DBA4" />
              <stop offset="100%" stopColor="#B89044" />
            </linearGradient>
          </defs>
          <path
            d="M0 240H366C278 204 198 152 128 96C76 54 34 24 0 4V240Z"
            fill="url(#ultraEmeraldBL)"
          />
          <path
            d="M366 240C278 204 198 152 128 96C76 54 34 24 0 4"
            stroke="url(#ultraGoldBL)"
            strokeWidth="3.5"
          />
          <path
            d="M324 240C242 206 170 156 106 106C62 72 28 44 0 26"
            stroke="#E7CA88"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 3. Subtle Floating Faceted Crystal Linework */}
      <motion.div
        aria-hidden="true"
        style={{ y: subtleParallaxY }}
        className="pointer-events-none absolute inset-0 select-none"
      >
        <svg
          viewBox="0 0 200 180"
          className="absolute left-0 top-6 h-[92px] w-[102px] text-[#C5A15A]/22 sm:h-[135px] sm:w-[150px] lg:h-[175px] lg:w-[195px] lg:text-[#C5A15A]/18"
          fill="none"
        >
          <path
            d="M0 16L78 46L108 118L52 164L0 146"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M78 46L22 94L52 164" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <svg
          viewBox="0 0 220 220"
          className="absolute right-0 top-6 h-[108px] w-[108px] text-[#C5A15A]/22 sm:h-[155px] sm:w-[155px] lg:h-[205px] lg:w-[205px] lg:text-[#C5A15A]/18"
          fill="none"
        >
          <path
            d="M220 18L134 54L104 136L164 202L220 182"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M134 54L198 110L164 202" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Luxury Header */}
        <motion.header
          className="mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-14"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div aria-hidden="true" className="mb-2.5 flex justify-center text-[#C5A15A]">
            <LuxuryDiamond className="h-7 w-7" />
          </div>

          <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#8A6829] sm:text-xs">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15A] sm:w-12" />
            <span>BESPOKE BACKLIT CREATIONS</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15A] sm:w-12" />
          </div>

          <h2
            id="ultra-luxury-heading"
            className="font-heading text-[2rem] font-bold uppercase leading-[1.12] tracking-[0.04em] sm:text-[2.75rem] lg:text-[3.25rem]"
          >
            <span className="text-[#103D30]">ULTRA</span>{" "}
            <span className="bg-gradient-to-r from-[#99712B] via-[#C5A15A] to-[#9B732D] bg-clip-text text-transparent">
              LUXURY
            </span>
          </h2>

          <div
            aria-hidden="true"
            className="mt-3.5 flex items-center justify-center gap-2.5 text-[#C5A15A]"
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15A]/80 sm:w-16" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A15A]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15A]/80 sm:w-16" />
          </div>

          <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-relaxed text-[#2D3E37] sm:text-[16px]">
            Sculpted monolithic translucent crystal dining islands, bar counters &amp; statement
            tables that glow with integrated illumination.
          </p>
        </motion.header>

        {/* Big 2-Card Showcase: Blue & Light Yellow */}
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:gap-8"
          variants={GRID_VARIANTS}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
        >
          {featuredProducts.map((item, idx) => {
            const fromLeft = idx % 2 === 0;
            return (
              <motion.article
                key={item.id}
                className="w-full"
                variants={makeCardVariants(fromLeft, prefersReducedMotion)}
              >
                <motion.div
                  className="w-full"
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                >
                  <Link
                    href={`/ultra-luxury#${item.id}`}
                    aria-label={`${item.name} — ${item.subtitle}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#C5A15A]/55 bg-[#103D30] shadow-[0_18px_42px_-16px_rgba(16,61,48,0.4)] transition-[border-color,box-shadow] duration-500 hover:border-[#C5A15A] hover:shadow-[0_28px_58px_-18px_rgba(16,61,48,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103D30] sm:aspect-[5/4] sm:rounded-[22px] lg:aspect-[16/11]"
                  >
                    <Image
                      src={item.image}
                      alt={`${item.name} — ${item.subtitle}`}
                      fill
                      loading="lazy"
                      quality={90}
                      sizes="(max-width: 639px) 100vw, 50vw"
                      className="scale-100 object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.06]"
                    />

                    {/* Bottom Dark Emerald Gradient Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#08241C] via-[#103D30]/85 via-42% to-transparent"
                    />

                    {/* Bottom Content + Circular Gold Arrow */}
                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 sm:p-6 lg:p-7">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-[15px] font-bold uppercase leading-snug tracking-[0.03em] text-white transition-colors duration-300 group-hover:text-[#F6E4BE] sm:text-[18px] lg:text-[21px]">
                          {item.name}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#F7F3EA]/90 sm:text-[14px]">
                          {item.subtitle}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/80 bg-[#103D30]/75 text-[#C5A15A] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C5A15A] group-hover:bg-[#C5A15A] group-hover:text-[#103D30] group-hover:shadow-[0_0_16px_rgba(197,161,90,0.45)] sm:h-10 sm:w-10"
                      >
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Centered CTA Buttons */}
        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:mt-11 sm:flex-row sm:gap-4"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, delay: 0.1, ease: LUXURY_EASE }}
        >
          <Button
            href="/ultra-luxury"
            variant="forest"
            size="lg"
            className="w-full border border-[#C5A15A]/45 bg-[#103D30] hover:bg-[#175140] sm:w-auto"
          >
            View Ultra Luxury Products
            <ArrowRight className="h-4 w-4 text-[#C5A15A]" />
          </Button>
          <EnquiryButton
            variant="outline"
            size="lg"
            product="Ultra Luxury Products"
            cta="Home ultra luxury"
            className="w-full border-[#C5A15A]/80 bg-[#FAF6EC]/85 text-[#103D30] hover:border-[#103D30] hover:bg-[#103D30] hover:text-white sm:w-auto"
          >
            Get a Quote
          </EnquiryButton>
        </motion.div>
      </div>
    </section>
  );
}
