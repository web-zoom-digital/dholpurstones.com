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
import Button from "../ui/Button";
import EnquiryButton from "../ui/EnquiryButton";
import { semiPreciousSubs } from "@/data/catalog";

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

export default function SemiPreciousSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const subtleParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-16, 16]
  );

  return (
    <section
      id="semi-precious"
      ref={sectionRef}
      aria-labelledby="semi-precious-heading"
      className="relative overflow-x-clip bg-[#F4ECE0] py-16 sm:py-20 lg:py-24"
    >
      {/* 1. Warm Ivory Marble Base (Vertically Mirrored at Top Edge for Seam-Free Marble Continuity) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <div
          className="absolute inset-0 -scale-y-100 bg-bottom bg-repeat-y opacity-90 md:hidden"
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
          className="hidden -scale-y-100 object-cover object-bottom opacity-90 md:block"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 84% 58% at 50% 52%, rgba(255,250,236,0.42) 0%, rgba(244,236,224,0.22) 62%, rgba(244,236,224,0.28) 100%)",
          }}
        />

        {/* Subtle Diagonal Champagne-Gold Gemstone Veining */}
        <svg
          className="absolute inset-0 h-full w-full opacity-45 md:opacity-35"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gemGoldVein" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C5A15A" stopOpacity="0" />
              <stop offset="50%" stopColor="#C5A15A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#A6823F" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-30,190 C210,140 310,275 560,215"
            fill="none"
            stroke="url(#gemGoldVein)"
            strokeWidth="1.4"
          />
          <path
            d="M900,670 C1120,610 1280,520 1480,455"
            fill="none"
            stroke="url(#gemGoldVein)"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/* 2. Polished Ivory Marble Floor Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[86px] select-none opacity-75 sm:h-[98px] lg:h-[120px] lg:opacity-60"
        style={{
          WebkitMaskImage:
            "linear-gradient(to top, transparent 0%, transparent 14%, black 38%, black 62%, transparent 100%)",
          maskImage:
            "linear-gradient(to top, transparent 0%, transparent 14%, black 38%, black 62%, transparent 100%)",
        }}
      >
        <Image
          src="/assets/collections/palace-floor-bottom.jpg"
          alt=""
          fill
          loading="lazy"
          quality={90}
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>

      {/* 3. Edge-Locked Smooth Emerald Corner (Only Bottom-Left — Never Collides with ArticlesSection Above!) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <svg
          viewBox="0 0 420 240"
          className="absolute bottom-0 left-0 h-[72px] w-[124px] sm:h-[120px] sm:w-[204px] lg:h-[180px] lg:w-[315px] xl:h-[205px] xl:w-[360px]"
          fill="none"
        >
          <defs>
            <linearGradient id="gemEmeraldBL" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0A2B22" />
              <stop offset="60%" stopColor="#103D30" />
              <stop offset="100%" stopColor="#1B5645" />
            </linearGradient>
            <linearGradient id="gemGoldBL" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#C5A15A" />
              <stop offset="50%" stopColor="#F1DBA4" />
              <stop offset="100%" stopColor="#B89044" />
            </linearGradient>
          </defs>
          <path
            d="M0 240H366C278 204 198 152 128 96C76 54 34 24 0 4V240Z"
            fill="url(#gemEmeraldBL)"
          />
          <path
            d="M366 240C278 204 198 152 128 96C76 54 34 24 0 4"
            stroke="url(#gemGoldBL)"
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

      {/* 4. Subtle Floating Faceted Crystal Linework (Gentle Parallax, Clear of Section Edges) */}
      <motion.div
        aria-hidden="true"
        style={{ y: subtleParallaxY }}
        className="pointer-events-none absolute inset-0 select-none"
      >
        {/* Top-Left Subtle Faceted Crystal Linework */}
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

        {/* Top-Right Subtle Faceted Crystal Linework */}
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
          <path d="M104 136L198 110L220 54" stroke="currentColor" strokeWidth="0.9" />
        </svg>

        {/* Bottom-Right Subtle Botanical / Mineral Accent */}
        <svg
          viewBox="0 0 180 150"
          className="absolute bottom-7 right-0 h-[66px] w-[82px] text-[#4A6B32]/38 blur-[0.8px] sm:bottom-8 sm:h-[100px] sm:w-[122px] lg:h-[130px] lg:w-[160px] lg:text-[#4A6B32]/42 lg:blur-[1px]"
          fill="currentColor"
        >
          <path d="M180 150H86C104 118 132 98 164 90C146 114 140 132 138 150H180Z" />
          <path d="M180 116C152 112 128 92 116 64C142 72 164 90 180 116Z" opacity="0.82" />
          <path d="M162 150C148 128 148 102 160 76C172 100 176 126 162 150Z" opacity="0.88" />
        </svg>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Luxury Gemstone Header */}
        <motion.header
          className="mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-14"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          {/* Faceted Gemstone Emblem */}
          <div aria-hidden="true" className="mb-2.5 flex justify-center text-[#C5A15A]">
            <svg className="h-7 w-12" viewBox="0 0 48 32" fill="none">
              <path
                d="M15 6H33L42 14L24 28L6 14L15 6Z"
                stroke="currentColor"
                strokeWidth="1.45"
                fill="rgba(197,161,90,0.12)"
              />
              <path d="M6 14H42" stroke="currentColor" strokeWidth="1.1" />
              <path d="M15 6L19 14L24 28L29 14L33 6" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </div>

          <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#8A6829] sm:text-xs">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15A] sm:w-12" />
            <span>NATURAL GEMSTONE SLABS</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15A] sm:w-12" />
          </div>

          <h2
            id="semi-precious-heading"
            className="font-heading text-[2rem] font-bold uppercase leading-[1.12] tracking-[0.04em] sm:text-[2.75rem] lg:text-[3.25rem]"
          >
            <span className="text-[#103D30]">SEMI-PRECIOUS</span>{" "}
            <span className="bg-gradient-to-r from-[#99712B] via-[#C5A15A] to-[#9B732D] bg-clip-text text-transparent">
              STONES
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
            Agate, lapis, jasper and tiger&apos;s eye — translucent slabs that glow when backlit.
          </p>
        </motion.header>

        {/* Responsive 2x3 Mobile / 3x2 Desktop Gemstone Grid */}
        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:gap-6"
          variants={GRID_VARIANTS}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
        >
          {semiPreciousSubs.map((s, idx) => {
            const fromLeft = idx % 2 === 0;

            return (
              <motion.article
                key={s.id}
                className="w-full"
                variants={makeCardVariants(fromLeft, prefersReducedMotion)}
              >
                <motion.div
                  className="w-full"
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                >
                  <Link
                    href={s.href}
                    aria-label={`${s.name} — ${s.note}`}
                    className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] border border-[#C5A15A]/55 bg-[#103D30] shadow-[0_14px_34px_-16px_rgba(16,61,48,0.34)] transition-[border-color,box-shadow] duration-500 hover:border-[#C5A15A] hover:shadow-[0_26px_52px_-18px_rgba(16,61,48,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103D30] sm:aspect-[23/20] sm:rounded-[18px] md:aspect-[4/3]"
                  >
                    <Image
                      src={s.image}
                      alt={`${s.name} — ${s.note}`}
                      fill
                      loading="lazy"
                      quality={90}
                      sizes="(max-width: 767px) 50vw, 33vw"
                      className="scale-100 object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.06]"
                    />

                    {/* Bottom Dark Emerald Gradient Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] bg-gradient-to-t from-[#08241C] via-[#103D30]/86 via-44% to-transparent"
                    />

                    {/* Bottom Content + Circular Gold Arrow */}
                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-2.5 sm:gap-3 sm:p-5">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-[12px] font-bold uppercase leading-tight tracking-[0.02em] text-white transition-colors duration-300 group-hover:text-[#F6E4BE] sm:text-[16px] sm:leading-snug sm:tracking-[0.03em]">
                          {s.name}
                        </h3>
                        <p className="mt-1 text-[10px] leading-[1.3] text-[#F7F3EA]/90 sm:text-[13px] sm:leading-[1.4]">
                          {s.note}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/80 bg-[#103D30]/75 text-[#C5A15A] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C5A15A] group-hover:bg-[#C5A15A] group-hover:text-[#103D30] group-hover:shadow-[0_0_16px_rgba(197,161,90,0.45)] sm:h-9 sm:w-9"
                      >
                        <ArrowRight className="h-3 w-3 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1 sm:h-4 sm:w-4" />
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
            href="/semi-precious"
            variant="forest"
            size="lg"
            className="w-full border border-[#C5A15A]/45 bg-[#103D30] hover:bg-[#175140] sm:w-auto"
          >
            View All Semi-Precious
            <ArrowRight className="h-4 w-4 text-[#C5A15A]" />
          </Button>
          <EnquiryButton
            variant="outline"
            size="lg"
            product="Semi-precious stones"
            cta="Home semi-precious"
            className="w-full border-[#C5A15A]/80 bg-[#FAF6EC]/85 text-[#103D30] hover:border-[#103D30] hover:bg-[#103D30] hover:text-white sm:w-auto"
          >
            Get a Quote
          </EnquiryButton>
        </motion.div>
      </div>
    </section>
  );
}
