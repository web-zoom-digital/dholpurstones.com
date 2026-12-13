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
import { sandstoneSubs } from "@/data/catalog";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

const OBJECT_POSITIONS: Record<string, string> = {
  "agra-red": "object-center",
  "dholpur-beige": "object-center",
  "dholpur-pink": "object-[center_42%]",
  "dholpur-chocolate": "object-center",
  "mint-sandstone": "object-[center_34%]",
  "sandstone-finishes": "object-[center_36%]",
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

export default function SandstoneSection() {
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
      id="sandstone"
      ref={sectionRef}
      aria-labelledby="sandstone-heading"
      className="relative overflow-x-clip bg-[#F4ECE0] py-16 sm:py-20 lg:py-24"
    >
      {/* 1. Warm Ivory Marble Base + Subtle Champagne-Gold Veining & Soft Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        {/* Mobile: Tiled natural marble texture so veining stays crisp on tall screens */}
        <div
          className="absolute inset-0 bg-top bg-repeat-y opacity-95 md:hidden"
          style={{
            backgroundImage: "url('/assets/collections/ivory-marble-wall.jpg')",
            backgroundSize: "100% auto",
          }}
        />
        {/* Tablet/Desktop: Full-bleed veined ivory marble */}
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
              "radial-gradient(ellipse 82% 58% at 50% 18%, rgba(255,252,246,0.44) 0%, rgba(246,239,226,0.22) 60%, rgba(226,212,188,0.34) 100%)",
          }}
        />
        {/* Subtle Champagne-Gold Diagonal Marble Vein Accents */}
        <svg
          className="absolute inset-0 h-full w-full opacity-45 md:opacity-35"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="sandstoneGoldVein" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C5A15A" stopOpacity="0" />
              <stop offset="50%" stopColor="#C5A15A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#A6823F" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-40,220 C190,170 280,295 510,240"
            fill="none"
            stroke="url(#sandstoneGoldVein)"
            strokeWidth="1.4"
          />
          <path
            d="M920,680 C1120,620 1280,520 1480,450"
            fill="none"
            stroke="url(#sandstoneGoldVein)"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/* 2. Subtle Polished Ivory Marble Floor Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[86px] select-none opacity-85 sm:h-[98px] lg:h-[120px] lg:opacity-70"
        style={{
          WebkitMaskImage: "linear-gradient(to top, black 60%, transparent 100%)",
          maskImage: "linear-gradient(to top, black 60%, transparent 100%)",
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

      {/* 3. Outer Edge Decorative Curves (Locked Flush to Section Corners) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        {/* Top-Left Flowing Dark Emerald Curve with Champagne-Gold Rim */}
        <svg
          viewBox="0 0 420 260"
          className="absolute left-0 top-0 h-[78px] w-[126px] sm:h-[128px] sm:w-[205px] lg:h-[205px] lg:w-[330px] xl:h-[235px] xl:w-[380px]"
          fill="none"
        >
          <defs>
            <linearGradient id="emeraldCornerTL" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0A2B22" />
              <stop offset="55%" stopColor="#103D30" />
              <stop offset="100%" stopColor="#1B5645" />
            </linearGradient>
            <linearGradient id="goldEdgeTL" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B89044" />
              <stop offset="50%" stopColor="#F1DBA4" />
              <stop offset="100%" stopColor="#C5A15A" />
            </linearGradient>
          </defs>
          <path
            d="M0 0H352C264 38 192 98 118 148C66 184 26 218 0 246V0Z"
            fill="url(#emeraldCornerTL)"
          />
          <path
            d="M352 0C264 38 192 98 118 148C66 184 26 218 0 246"
            stroke="url(#goldEdgeTL)"
            strokeWidth="4"
          />
          <path
            d="M315 0C234 38 168 92 102 138C56 170 22 198 0 222"
            stroke="#E7CA88"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
        </svg>

        {/* Bottom-Right Matching Dark Emerald Curve with Champagne-Gold Rim */}
        <svg
          viewBox="0 0 420 240"
          className="absolute bottom-0 right-0 h-[72px] w-[126px] sm:h-[120px] sm:w-[205px] lg:h-[185px] lg:w-[325px] xl:h-[210px] xl:w-[375px]"
          fill="none"
        >
          <defs>
            <linearGradient id="emeraldCornerBR" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#0A2B22" />
              <stop offset="60%" stopColor="#103D30" />
              <stop offset="100%" stopColor="#1B5645" />
            </linearGradient>
            <linearGradient id="goldEdgeBR" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C5A15A" />
              <stop offset="50%" stopColor="#F1DBA4" />
              <stop offset="100%" stopColor="#B89044" />
            </linearGradient>
          </defs>
          <path
            d="M420 240H54C142 204 222 152 292 96C344 54 386 24 420 4V240Z"
            fill="url(#emeraldCornerBR)"
          />
          <path
            d="M54 240C142 204 222 152 292 96C344 54 386 24 420 4"
            stroke="url(#goldEdgeBR)"
            strokeWidth="4"
          />
          <path
            d="M96 240C178 206 250 156 314 106C358 72 392 44 420 26"
            stroke="#E7CA88"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/* Subtle Floating Interior Decorative Elements (Gentle Parallax) */}
      <motion.div
        aria-hidden="true"
        style={{ y: subtleParallaxY }}
        className="pointer-events-none absolute inset-0 select-none"
      >

        {/* Top-Right Faint Architectural Silhouette Shadow */}
        <svg
          viewBox="0 0 220 260"
          className="absolute right-0 top-3 h-[110px] w-[92px] text-[#C5A15A]/[0.18] sm:top-5 sm:h-[155px] sm:w-[130px] lg:top-6 lg:h-[210px] lg:w-[175px] lg:text-[#C5A15A]/[0.14] xl:h-[250px] xl:w-[210px]"
          fill="none"
        >
          <path
            d="M220 248H18V124C18 64 66 20 124 20C166 20 198 40 220 72"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M46 248V130C46 82 82 48 124 48C160 48 188 68 206 98V248"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M220 4L68 156M220 46L110 156"
            stroke="#D6B97D"
            strokeOpacity="0.25"
            strokeWidth="18"
          />
        </svg>

        {/* Bottom-Left Restrained Botanical Leaf Accent */}
        <svg
          viewBox="0 0 180 150"
          className="absolute bottom-0 left-0 h-[70px] w-[86px] text-[#4A6B32]/40 blur-[0.8px] sm:h-[105px] sm:w-[128px] lg:h-[135px] lg:w-[165px] lg:text-[#4A6B32]/45 lg:blur-[1px] xl:h-[155px] xl:w-[190px]"
          fill="currentColor"
        >
          <path d="M0 150H94C76 118 48 98 16 90C34 114 40 132 42 150H0Z" />
          <path d="M0 116C28 112 52 92 64 64C38 72 16 90 0 116Z" opacity="0.82" />
          <path d="M18 150C32 128 32 102 20 76C8 100 4 126 18 150Z" opacity="0.88" />
        </svg>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Premium Editorial Heading */}
        <motion.header
          className="mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-14"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          {/* Subtle Gold Lotus Emblem */}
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
            <span>DIRECT FROM OUR MINES</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15A] sm:w-12" />
          </div>

          <h2
            id="sandstone-heading"
            className="font-heading text-[2rem] font-bold uppercase leading-[1.12] tracking-[0.04em] sm:text-[2.75rem] lg:text-[3.3rem]"
          >
            <span className="text-[#103D30]">DHOLPUR</span>{" "}
            <span className="bg-gradient-to-r from-[#99712B] via-[#C5A15A] to-[#9B732D] bg-clip-text text-transparent">
              SANDSTONE
            </span>
          </h2>

          {/* Restrained Gold Diamond Divider */}
          <div
            aria-hidden="true"
            className="mt-3.5 flex items-center justify-center gap-2.5 text-[#C5A15A]"
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15A]/80 sm:w-16" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A15A]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15A]/80 sm:w-16" />
          </div>

          <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-relaxed text-[#2D3E37] sm:text-[16px]">
            Four signature colours, quarried and cut in-house — slabs, tiles, blocks and carved
            elevations.
          </p>
        </motion.header>

        {/* Product Grid: 2 cols mobile, 2 cols tablet, 4+2 left-aligned desktop */}
        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-5 xl:gap-6"
          variants={GRID_VARIANTS}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
        >
          {sandstoneSubs.map((s, idx) => {
            const fromLeft = idx % 2 === 0;
            const objPos = OBJECT_POSITIONS[s.id] ?? "object-center";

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
                    className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] border border-[#C5A15A]/55 bg-[#103D30] shadow-[0_14px_34px_-16px_rgba(16,61,48,0.34)] transition-[border-color,box-shadow] duration-500 hover:border-[#C5A15A] hover:shadow-[0_26px_52px_-18px_rgba(16,61,48,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103D30] sm:aspect-[23/20] sm:rounded-[18px] lg:aspect-[21/20] xl:aspect-[11/10]"
                  >
                    <Image
                      src={s.image}
                      alt={`${s.name} — ${s.note}`}
                      fill
                      loading="lazy"
                      quality={90}
                      sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 25vw"
                      className={`scale-100 object-cover ${objPos} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.06]`}
                    />

                    {/* Bottom Dark Emerald Gradient Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] bg-gradient-to-t from-[#08241C] via-[#103D30]/88 via-46% to-transparent sm:h-[72%]"
                    />

                    {/* Bottom Content + Circular Gold Arrow */}
                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-1.5 p-2.5 sm:gap-3 sm:p-4 lg:p-3.5 xl:p-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-[12px] font-bold uppercase leading-tight tracking-[0.02em] text-white transition-colors duration-300 group-hover:text-[#F6E4BE] sm:text-[15px] sm:leading-snug sm:tracking-[0.03em] lg:text-[14px] xl:text-[16px]">
                          {s.name}
                        </h3>
                        <p className="mt-1 text-[10px] leading-[1.3] text-[#F7F3EA]/90 sm:text-[12.5px] sm:leading-[1.38] lg:text-[10.5px] lg:leading-[1.34] xl:text-[12px] xl:leading-[1.38]">
                          {s.note}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/80 bg-[#103D30]/75 text-[#C5A15A] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C5A15A] group-hover:bg-[#C5A15A] group-hover:text-[#103D30] group-hover:shadow-[0_0_16px_rgba(197,161,90,0.45)] sm:h-8 sm:w-8 lg:h-7 lg:w-7 xl:h-8 xl:w-8"
                      >
                        <ArrowRight className="h-3 w-3 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1 sm:h-3.5 sm:w-3.5" />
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
            href="/sandstone"
            variant="forest"
            size="lg"
            className="w-full border border-[#C5A15A]/45 bg-[#103D30] hover:bg-[#175140] sm:w-auto"
          >
            View Sandstone Range
            <ArrowRight className="h-4 w-4 text-[#C5A15A]" />
          </Button>
          <EnquiryButton
            variant="outline"
            size="lg"
            product="Dholpur sandstone"
            cta="Home sandstone"
            className="w-full border-[#C5A15A]/80 bg-[#FAF6EC]/85 text-[#103D30] hover:border-[#103D30] hover:bg-[#103D30] hover:text-white sm:w-auto"
          >
            Get a Quote
          </EnquiryButton>
        </motion.div>
      </div>
    </section>
  );
}
