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
import { articleSubs } from "@/data/catalog";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

const OBJECT_STYLES: Record<string, string> = {
  peacock: "object-[center_22%]",
  elephant: "scale-[1.12] object-[center_46%] motion-safe:group-hover:scale-[1.18]",
  guard: "object-[center_18%]",
  mandir: "object-center",
  "jali-lamps": "object-[center_28%]",
  lion: "object-[center_52%]",
};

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

/** Only hand-crafted items — sculptures, lanterns, fountains, reliefs. */
export default function ArticlesSection() {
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
      id="stone-articles"
      ref={sectionRef}
      aria-labelledby="articles-heading"
      className="relative overflow-x-clip bg-[#F4ECE0] py-16 sm:py-20 lg:py-24"
    >
      {/* 1. Warm Ivory Marble Base + Champagne-Gold Veins (Seamless Continuous Flow into SemiPreciousSection) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <div
          className="absolute inset-0 bg-bottom bg-repeat-y opacity-90 md:hidden"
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
          className="hidden object-cover object-bottom opacity-90 md:block"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 84% 58% at 50% 24%, rgba(255,252,246,0.44) 0%, rgba(244,236,224,0.22) 62%, rgba(244,236,224,0.28) 100%)",
          }}
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-45 md:opacity-35"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="articlesGoldVein" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C5A15A" stopOpacity="0" />
              <stop offset="50%" stopColor="#C5A15A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#A6823F" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-30,260 C210,190 310,330 560,250"
            fill="none"
            stroke="url(#articlesGoldVein)"
            strokeWidth="1.4"
          />
          <path
            d="M890,650 C1100,590 1270,490 1480,430"
            fill="none"
            stroke="url(#articlesGoldVein)"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/* Delicate Centered Champagne Hairline Separating Ivory Sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-[#C5A15A]/30 to-transparent"
      />

      {/* 2. Top-Left Outer Edge Curve (Anchored Below Dark GardenSection — Bottom Seam Left Clean) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <svg
          viewBox="0 0 420 260"
          className="absolute left-0 top-0 h-[76px] w-[124px] sm:h-[126px] sm:w-[204px] lg:h-[195px] lg:w-[315px] xl:h-[225px] xl:w-[365px]"
          fill="none"
        >
          <defs>
            <linearGradient id="articlesEmeraldTL" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0A2B22" />
              <stop offset="55%" stopColor="#103D30" />
              <stop offset="100%" stopColor="#1B5645" />
            </linearGradient>
            <linearGradient id="articlesGoldTL" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B89044" />
              <stop offset="50%" stopColor="#F1DBA4" />
              <stop offset="100%" stopColor="#C5A15A" />
            </linearGradient>
          </defs>
          <path
            d="M0 0H352C264 38 192 98 118 148C66 184 26 218 0 246V0Z"
            fill="url(#articlesEmeraldTL)"
          />
          <path
            d="M352 0C264 38 192 98 118 148C66 184 26 218 0 246"
            stroke="url(#articlesGoldTL)"
            strokeWidth="3.5"
          />
          <path
            d="M315 0C234 38 168 92 102 138C56 170 22 198 0 222"
            stroke="#E7CA88"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Subtle Floating Interior Architectural Accents (With Gentle Parallax) */}
      <motion.div
        aria-hidden="true"
        style={{ y: subtleParallaxY }}
        className="pointer-events-none absolute inset-0 select-none"
      >
        {/* Top-Right Carved Jharokha Arch Silhouette */}
        <svg
          viewBox="0 0 220 260"
          className="absolute right-0 top-4 h-[112px] w-[94px] text-[#C5A15A]/[0.2] sm:top-6 sm:h-[165px] sm:w-[140px] lg:h-[220px] lg:w-[185px] lg:text-[#C5A15A]/[0.15]"
          fill="none"
        >
          <path
            d="M220 248H22V126C22 66 68 22 124 22C166 22 198 42 220 72"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M50 248V132C50 84 84 50 124 50C160 50 188 70 206 98V248"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Bottom-Left Subtle Botanical Accent (Raised Well Above Section Seam) */}
        <svg
          viewBox="0 0 180 150"
          className="absolute bottom-10 left-0 h-[66px] w-[82px] text-[#4A6B32]/38 blur-[0.8px] sm:bottom-12 sm:h-[100px] sm:w-[122px] lg:h-[130px] lg:w-[160px] lg:text-[#4A6B32]/42 lg:blur-[1px]"
          fill="currentColor"
        >
          <path d="M0 150H94C76 118 48 98 16 90C34 114 40 132 42 150H0Z" />
          <path d="M0 116C28 112 52 92 64 64C38 72 16 90 0 116Z" opacity="0.82" />
          <path d="M18 150C32 128 32 102 20 76C8 100 4 126 18 150Z" opacity="0.88" />
        </svg>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Heritage Header */}
        <motion.header
          className="mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-14"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          {/* Gold Lotus Crest */}
          <div aria-hidden="true" className="mb-2.5 flex justify-center text-[#C5A15A]">
            <svg className="h-7 w-12" viewBox="0 0 56 32" fill="none">
              <path
                d="M28 4C31.2 10.5 31.8 16.5 28 22.5C24.2 16.5 24.8 10.5 28 4Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="rgba(197,161,90,0.14)"
              />
              <path
                d="M27.2 22.5C20.5 21.2 16.2 16.8 14.5 10.2C20.8 11.4 25 15.6 27.2 22.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="rgba(197,161,90,0.1)"
              />
              <path
                d="M28.8 22.5C35.5 21.2 39.8 16.8 41.5 10.2C35.2 11.4 31 15.6 28.8 22.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="rgba(197,161,90,0.1)"
              />
              <path
                d="M25 23.2C17.8 23.8 12.2 21.4 8.5 16.4C14.8 16.4 20.5 18.8 25 23.2Z"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path
                d="M31 23.2C38.2 23.8 43.8 21.4 47.5 16.4C41.2 16.4 35.5 18.8 31 23.2Z"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            </svg>
          </div>

          <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#8A6829] sm:text-xs">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15A] sm:w-12" />
            <span>HAND CRAFTED IN SIKANDRA</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15A] sm:w-12" />
          </div>

          <h2
            id="articles-heading"
            className="font-heading text-[2rem] font-bold uppercase leading-[1.12] tracking-[0.04em] sm:text-[2.75rem] lg:text-[3.25rem]"
          >
            <span className="text-[#103D30]">SANDSTONE</span>{" "}
            <span className="bg-gradient-to-r from-[#99712B] via-[#C5A15A] to-[#9B732D] bg-clip-text text-transparent">
              ARTICLES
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
            Sculptures and garden pieces carved by hereditary master artisans — made to your size
            and design.
          </p>
        </motion.header>

        {/* Responsive 2x3 Mobile / 3x2 Desktop Portrait Sculpture Grid */}
        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:gap-6"
          variants={GRID_VARIANTS}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
        >
          {articleSubs.map((a, idx) => {
            const fromLeft = idx % 2 === 0;
            const imgClass = OBJECT_STYLES[a.id] ?? "object-center";
            const defaultZoom =
              a.id === "elephant" ? "" : "scale-100 motion-safe:group-hover:scale-[1.06]";

            return (
              <motion.article
                key={a.id}
                className="w-full"
                variants={makeCardVariants(fromLeft, prefersReducedMotion)}
              >
                <motion.div
                  className="w-full"
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                >
                  <Link
                    href={a.href}
                    aria-label={`${a.name} — ${a.note}`}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[16px] border border-[#C5A15A]/55 bg-[#103D30] shadow-[0_14px_34px_-16px_rgba(16,61,48,0.34)] transition-[border-color,box-shadow] duration-500 hover:border-[#C5A15A] hover:shadow-[0_26px_52px_-18px_rgba(16,61,48,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103D30] sm:aspect-[4/5] sm:rounded-[18px]"
                  >
                    <Image
                      src={a.image}
                      alt={`${a.name} — ${a.note}`}
                      fill
                      loading="lazy"
                      quality={90}
                      sizes="(max-width: 767px) 50vw, 33vw"
                      className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${defaultZoom} ${imgClass}`}
                    />

                    {/* Bottom Dark Emerald Gradient Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#08241C] via-[#103D30]/86 via-42% to-transparent"
                    />

                    {/* Bottom Content + Circular Gold Arrow */}
                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-2.5 sm:gap-3 sm:p-5">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-[12px] font-bold uppercase leading-tight tracking-[0.02em] text-white transition-colors duration-300 group-hover:text-[#F6E4BE] sm:text-[16px] sm:leading-snug sm:tracking-[0.03em]">
                          {a.name}
                        </h3>
                        <p className="mt-1 text-[10px] leading-[1.3] text-[#F7F3EA]/90 sm:text-[13px] sm:leading-[1.4]">
                          {a.note}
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
            href="/articles"
            variant="forest"
            size="lg"
            className="w-full border border-[#C5A15A]/45 bg-[#103D30] hover:bg-[#175140] sm:w-auto"
          >
            View All Articles
            <ArrowRight className="h-4 w-4 text-[#C5A15A]" />
          </Button>
          <EnquiryButton
            variant="outline"
            size="lg"
            product="Hand-carved stone article"
            cta="Home articles"
            className="w-full border-[#C5A15A]/80 bg-[#FAF6EC]/85 text-[#103D30] hover:border-[#103D30] hover:bg-[#103D30] hover:text-white sm:w-auto"
          >
            Get a Quote
          </EnquiryButton>
        </motion.div>
      </div>
    </section>
  );
}
