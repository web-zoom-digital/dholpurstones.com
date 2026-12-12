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
import { categories, type CategoryId } from "@/data/catalog";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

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
};

/** Luxury editorial 3x2 collection showcase with uniform card proportions. */
export default function Collections() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="relative overflow-x-clip bg-[#F7F3EA] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Warm Ivory Marble Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% 0%, rgba(255,253,249,0.92) 0%, rgba(247,243,234,0.86) 60%, rgba(238,230,213,0.72) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Heading */}
        <motion.header
          className="mx-auto mb-11 max-w-3xl text-center sm:mb-14"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#8F6E2F] sm:text-xs">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15A] sm:w-12" />
            <span>WHAT WE OFFER</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15A] sm:w-12" />
          </div>

          <h2
            id="collections-heading"
            className="font-heading text-[1.9rem] font-bold tracking-[0.02em] text-[#103D30] sm:text-[2.55rem] lg:text-[2.95rem] lg:leading-[1.14]"
          >
            Our Stone Collections
          </h2>

          {/* Restrained Gold Diamond Divider */}
          <div
            aria-hidden="true"
            className="mt-4 flex items-center justify-center gap-2.5 text-[#C5A15A]"
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15A]/80 sm:w-16" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A15A]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15A]/80 sm:w-16" />
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#2F443C]/85 sm:text-[16px]">
            From our own Dholpur mines to architectural stone and hand-crafted works — explore our
            curated range of natural stones for timeless spaces.
          </p>
        </motion.header>

        {/* Strict 3x2 Equal-Dimension Grid (Desktop: 3 cols x 2 rows, Tablet: 2 cols, Mobile: 1 col) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {categories.map((cat, idx) => {
            const meta = CARD_META[cat.id];
            const BadgeIcon = meta.icon;
            const fromLeft = idx % 2 === 0;

            return (
              <motion.article
                key={cat.id}
                className="w-full"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: fromLeft ? -28 : 28,
                        y: 16,
                      }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: LUXURY_EASE,
                }}
              >
                <motion.div
                  className="w-full"
                  whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                >
                  <Link
                    href={cat.href}
                    aria-label={`${cat.name} — ${cat.blurb}`}
                    className="group relative block aspect-[23/20] w-full overflow-hidden rounded-[20px] border border-[#C5A15A]/45 bg-[#103D30] shadow-[0_14px_34px_-16px_rgba(16,61,48,0.36)] transition-[border-color,box-shadow] duration-500 hover:border-[#C5A15A] hover:shadow-[0_28px_56px_-18px_rgba(16,61,48,0.52)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103D30]"
                  >
                    {/* High-Resolution Genuine Product Photo */}
                    <Image
                      src={cat.image}
                      alt={`${cat.name} — ${cat.blurb}`}
                      fill
                      loading="lazy"
                      quality={90}
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className={`scale-100 object-cover ${meta.objectPosition} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.06]`}
                    />

                    {/* Top Subtle Scrim + Bottom Deep Emerald Gradient */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C2E24]/35 via-transparent to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#08241C] via-[#103D30]/86 via-48% to-transparent"
                    />

                    {/* Top-Left Premium Category Badge */}
                    <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#C5A15A]/55 bg-[#103D30]/90 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#C5A15A] shadow-sm backdrop-blur-md">
                      <BadgeIcon className="h-3.5 w-3.5 shrink-0 text-[#C5A15A]" />
                      <span>{cat.badge}</span>
                    </span>

                    {/* Bottom Card Content (Complete Readable Description + Gold Arrow) */}
                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3.5 p-4 sm:p-5 lg:p-4 xl:p-5">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-[16px] font-bold uppercase leading-snug tracking-[0.03em] text-white transition-colors duration-300 group-hover:text-[#F6E4BE] lg:text-[15px] xl:text-[18px]">
                          {cat.name}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-[1.42] text-[#F7F3EA]/90 lg:text-[11.5px] lg:leading-[1.38] xl:text-[13px] xl:leading-[1.42]">
                          {cat.blurb}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/80 bg-[#103D30]/75 text-[#C5A15A] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C5A15A] group-hover:bg-[#C5A15A] group-hover:text-[#103D30] group-hover:shadow-[0_0_18px_rgba(197,161,90,0.45)] xl:h-10 xl:w-10"
                      >
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
