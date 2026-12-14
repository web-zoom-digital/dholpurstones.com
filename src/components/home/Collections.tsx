"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  LuArrowRight as ArrowRight,
  LuCrown as Crown,
  LuGem as Gem,
  LuHammer as Hammer,
  LuLayers as Layers,
  LuMountain as Mountain,
  LuTrees as Trees,
} from "react-icons/lu";
import { IoDiamondOutline as LuxuryDiamond } from "react-icons/io5";
import { categories, type CategoryId } from "@/data/catalog";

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
        x: fromLeft ? -20 : 20,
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

const CARD_META: Record<
  CategoryId,
  {
    objectPosition: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  sandstone: {
    objectPosition: "object-center",
    icon: Mountain,
  },
  "wall-cladding": {
    objectPosition: "object-center",
    icon: Layers,
  },
  "farmhouse-gardens": {
    objectPosition: "object-center",
    icon: Trees,
  },
  "stone-articles": {
    objectPosition: "object-[center_22%]",
    icon: Hammer,
  },
  "semi-precious": {
    objectPosition: "object-center",
    icon: Gem,
  },
  "exclusive-imported": {
    objectPosition: "object-center",
    icon: Crown,
  },
  "ultra-luxury": {
    objectPosition: "object-center",
    icon: LuxuryDiamond,
  },
};

/** Luxury Indian palace marble gallery showcase with a 3x2 collection grid. */
export default function Collections() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="relative overflow-x-clip bg-[#F4ECE0] pb-24 pt-[76px] sm:pb-28 sm:pt-20 md:pb-24 md:pt-16 lg:pb-28 lg:pt-20 xl:pb-32 xl:pt-24"
    >
      {/* MOBILE (<768px): Dedicated Portrait Palace Marble Gallery Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none md:hidden">
        {/* Continuous Fluted Pilasters + Bookmatched Veined Ivory Marble */}
        <div
          className="absolute inset-0 bg-top bg-repeat-y"
          style={{
            backgroundImage: "url('/assets/collections/palace-mobile-mid.jpg')",
            backgroundSize: "100% auto",
          }}
        />

        {/* Top Palace Cusped Arch, Backlit Jaali Spandrels & Foliage */}
        <div
          className="absolute inset-x-0 top-0 aspect-[756/620] w-full"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
          }}
        >
          <Image
            src="/assets/collections/palace-mobile-top.jpg"
            alt=""
            fill
            loading="lazy"
            quality={90}
            sizes="100vw"
            className="object-cover object-top"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 66% at 50% 62%, rgba(252,248,238,0.68) 0%, rgba(252,248,238,0.22) 60%, transparent 100%)",
            }}
          />
        </div>

        {/* Bottom Marble Urn Planters & Polished Inlaid Reflective Marble Floor */}
        <div
          className="absolute inset-x-0 bottom-0 aspect-[756/384] w-full"
          style={{
            WebkitMaskImage: "linear-gradient(to top, black 82%, transparent 100%)",
            maskImage: "linear-gradient(to top, black 82%, transparent 100%)",
          }}
        >
          <Image
            src="/assets/collections/palace-mobile-bottom.jpg"
            alt=""
            fill
            loading="lazy"
            quality={90}
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </div>
      </div>

      {/* DESKTOP & TABLET (>=768px): 1. Full-Section Warm Veined Ivory Marble Texture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden select-none md:block">
        <Image
          src="/assets/collections/ivory-marble-wall.jpg"
          alt=""
          fill
          loading="lazy"
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-95"
        />
        {/* Soft Ambient Golden Architectural Lighting */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 78% 50% at 50% 14%, rgba(255,251,242,0.72) 0%, rgba(246,238,224,0.28) 58%, rgba(197,161,90,0.12) 100%)",
          }}
        />
      </div>

      {/* 2. Top Palace Cusped Marble Arch & Backlit Jaali Spandrels (Tablet & Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-[270px] select-none md:block lg:h-[305px] xl:h-[345px]"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, black 58%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 58%, transparent 100%)",
        }}
      >
        <Image
          src="/assets/collections/palace-arch-top.jpg"
          alt=""
          fill
          loading="lazy"
          quality={90}
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Soft Central Halo Behind Heading Text for Crisp Contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 85% at 50% 60%, rgba(251,246,236,0.88) 0%, rgba(251,246,236,0.45) 60%, transparent 100%)",
          }}
        />
      </div>

      {/* 3. Left & Right Carved Marble Pillars, Jaali Alcoves & Planters (Simplified on Mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[72px] left-0 hidden h-[440px] w-[108px] select-none opacity-55 md:block lg:bottom-[86px] lg:top-[225px] lg:h-auto lg:w-[168px] lg:opacity-95 xl:bottom-[92px] xl:top-[255px] xl:w-[245px]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, black 34%, rgba(0,0,0,0.72) 64%, transparent 98%), linear-gradient(to bottom, transparent 0%, black 20%, black 88%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to right, black 34%, rgba(0,0,0,0.72) 64%, transparent 98%), linear-gradient(to bottom, transparent 0%, black 20%, black 88%, transparent 100%)",
          maskComposite: "intersect",
        }}
      >
        <Image
          src="/assets/collections/palace-pillar-left.jpg"
          alt=""
          fill
          loading="lazy"
          quality={90}
          sizes="260px"
          className="object-cover object-left-bottom"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[72px] right-0 hidden h-[440px] w-[108px] select-none opacity-55 md:block lg:bottom-[86px] lg:top-[225px] lg:h-auto lg:w-[168px] lg:opacity-95 xl:bottom-[92px] xl:top-[255px] xl:w-[245px]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to left, black 34%, rgba(0,0,0,0.72) 64%, transparent 98%), linear-gradient(to bottom, transparent 0%, black 20%, black 88%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to left, black 34%, rgba(0,0,0,0.72) 64%, transparent 98%), linear-gradient(to bottom, transparent 0%, black 20%, black 88%, transparent 100%)",
          maskComposite: "intersect",
        }}
      >
        <Image
          src="/assets/collections/palace-pillar-right.jpg"
          alt=""
          fill
          loading="lazy"
          quality={90}
          sizes="260px"
          className="object-cover object-right-bottom"
        />
      </div>

      {/* 4. Polished Reflective Veined Marble Flooring (Tablet & Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[112px] select-none md:block lg:h-[126px] xl:h-[138px]"
        style={{
          WebkitMaskImage: "linear-gradient(to top, black 68%, transparent 100%)",
          maskImage: "linear-gradient(to top, black 68%, transparent 100%)",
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
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,244,214,0.34) 0%, rgba(197,161,90,0.08) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Main Content Container (Framed Inside the Palace Arch & Pillars) */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-8">
        {/* Centered Luxury Palace Heading */}
        <motion.header
          className="mx-auto mb-9 max-w-2xl px-4 text-center sm:mb-12 sm:px-0 lg:mb-14"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: LUXURY_EASE }}
        >
          {/* Gold Lotus Emblem */}
          <div aria-hidden="true" className="mb-2.5 flex justify-center text-[#C5A15A]">
            <svg className="h-8 w-14 drop-shadow-[0_2px_6px_rgba(197,161,90,0.3)]" viewBox="0 0 56 32" fill="none">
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
              <path
                d="M14 27.5H42"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.75"
              />
            </svg>
          </div>

          <div className="mb-2.5 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#8A6829] sm:text-xs">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15A] sm:w-12" />
            <span>WHAT WE OFFER</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15A] sm:w-12" />
          </div>

          <h2
            id="collections-heading"
            className="font-heading text-[1.9rem] font-bold tracking-[0.02em] text-[#103D30] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] sm:text-[2.55rem] lg:text-[2.95rem] lg:leading-[1.14]"
          >
            Our Stone Collections
          </h2>

          {/* Champagne-Gold Decorative Divider */}
          <div
            aria-hidden="true"
            className="mt-3.5 flex items-center justify-center gap-2.5 text-[#C5A15A]"
          >
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C5A15A]/85 sm:w-20" />
            <span className="h-2 w-2 rotate-45 bg-[#C5A15A] shadow-[0_0_8px_rgba(197,161,90,0.45)]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C5A15A]/85 sm:w-20" />
          </div>

          <p className="mx-auto mt-3.5 max-w-xl px-4 text-[14.5px] leading-relaxed text-[#283B34] sm:max-w-2xl sm:text-[16px]">
            From our own Dholpur mines to architectural stone and hand-crafted works — explore our
            curated range of natural stones for timeless spaces.
          </p>
        </motion.header>

        {/* Consistent Grid: 2 cols mobile, 2 cols tablet, 3x2 cols desktop */}
        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-6 xl:gap-7"
          variants={GRID_VARIANTS}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
        >
          {categories.map((cat, idx) => {
            const meta = CARD_META[cat.id];
            const BadgeIcon = meta.icon;
            const fromLeft = idx % 2 === 0;
            const isFullWidthTail =
              idx === categories.length - 1 && categories.length % 2 === 1;

            return (
              <motion.article
                key={cat.id}
                className={`w-full ${isFullWidthTail ? "col-span-2 lg:col-span-3" : ""}`}
                variants={makeCardVariants(fromLeft, prefersReducedMotion)}
              >
                <motion.div
                  className="w-full"
                  whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                >
                  <Link
                    href={cat.href}
                    aria-label={`${cat.name} — ${cat.blurb}`}
                    className={`group relative block w-full overflow-hidden rounded-[18px] border border-[#C5A15A]/55 bg-[#103D30] shadow-[0_18px_38px_-14px_rgba(16,61,48,0.42),0_8px_20px_-10px_rgba(138,104,41,0.22)] transition-[border-color,box-shadow] duration-500 hover:border-[#C5A15A] hover:shadow-[0_30px_58px_-16px_rgba(16,61,48,0.58)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103D30] sm:rounded-[20px] ${
                      isFullWidthTail
                        ? "aspect-[16/10] sm:aspect-[23/11] lg:aspect-[24/8]"
                        : "aspect-[5/7] sm:aspect-[23/20]"
                    }`}
                  >
                    {/* High-Resolution Genuine Product Photograph */}
                    <Image
                      src={cat.image}
                      alt={`${cat.name} — ${cat.blurb}`}
                      fill
                      loading="eager"
                      sizes="(max-width: 767px) 50vw, (max-width: 1023px) 50vw, 33vw"
                      className={`scale-100 object-cover ${meta.objectPosition} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.06]`}
                    />

                    {/* Top Subtle Scrim + Bottom Deep Emerald Gradient */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C2E24]/35 via-transparent to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[#08241C] via-[#103D30]/88 via-48% to-transparent sm:h-[68%]"
                    />

                    {/* Top-Left Premium Category Badge */}
                    <span className="absolute left-2.5 top-2.5 z-10 inline-flex max-w-[calc(100%-20px)] items-center gap-1 whitespace-nowrap rounded-full border border-[#C5A15A]/55 bg-[#103D30]/90 px-2 py-1 text-[7.5px] font-bold uppercase tracking-[0.06em] text-[#C5A15A] shadow-sm backdrop-blur-md sm:left-4 sm:top-4 sm:max-w-none sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[10.5px] sm:tracking-[0.14em]">
                      <BadgeIcon className="h-2.5 w-2.5 shrink-0 text-[#C5A15A] sm:h-3.5 sm:w-3.5" />
                      <span className="truncate">{cat.badge}</span>
                    </span>

                    {/* Bottom Card Content */}
                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-1.5 p-2.5 sm:gap-3.5 sm:p-5 lg:p-4 xl:p-5">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-[12px] font-bold uppercase leading-tight tracking-[0.02em] text-white transition-colors duration-300 group-hover:text-[#F6E4BE] sm:text-[16px] sm:leading-snug sm:tracking-[0.03em] lg:text-[15px] xl:text-[17.5px]">
                          {cat.name}
                        </h3>
                        <p className="mt-1 text-[10px] leading-[1.3] text-[#F7F3EA]/90 sm:text-[12.5px] sm:leading-[1.42] lg:text-[11.5px] lg:leading-[1.38] xl:text-[12.5px] xl:leading-[1.42]">
                          {cat.blurb}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/80 bg-[#103D30]/75 text-[#C5A15A] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C5A15A] group-hover:bg-[#C5A15A] group-hover:text-[#103D30] group-hover:shadow-[0_0_18px_rgba(197,161,90,0.45)] sm:h-9 sm:w-9 xl:h-10 xl:w-10"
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
      </div>
    </section>
  );
}
