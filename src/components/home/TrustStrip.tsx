import React from "react";
import { Reveal } from "../ui/Reveal";
import CountUp from "../ui/CountUp";
import { LuAward as Award } from "react-icons/lu";

const stats = [
  { value: 70, suffix: "+", label: "Years of legacy", sub: "Since 1953" },
  { value: 300, suffix: "+", label: "Elevation designs", sub: "Govt. of India awarded" },
  { value: 50, suffix: "+", label: "ISKCON temples", sub: "Stone supplied worldwide" },
  { value: 4, suffix: "", label: "Locations", sub: "India & Canada" },
];

/** Floating stat card that overlaps the hero's curved edge. */
export default function TrustStrip() {
  return (
    <div className="container-x relative z-10 -mt-10 sm:-mt-20">
      <Reveal className="overflow-hidden rounded-[1.25rem] border border-gold/45 bg-white shadow-[0_22px_48px_-20px_rgba(11,42,34,0.48)] sm:rounded-[1.75rem] sm:border-gold/40 sm:shadow-[0_28px_60px_-24px_rgba(11,42,34,0.55)]">
        {/* International Award Header Bar */}
        <div className="relative overflow-hidden border-b border-gold/35 bg-gradient-to-r from-forest-deep via-[#0e3329] to-forest-deep px-3.5 py-3 text-center sm:px-5 sm:py-3.5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_50%_0%,rgba(197,161,91,0.18)_0%,transparent_72%)]"
          />

          <div className="relative flex flex-col items-center justify-center gap-1.5 sm:flex-row sm:gap-3.5">
            {/* Mobile Centered Award Crest with Flanking Hairlines */}
            <div className="flex items-center justify-center gap-2.5 sm:hidden">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/70" />
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold shadow-sm">
                <Award className="h-3.5 w-3.5" />
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/70" />
            </div>

            <Award className="hidden h-5 w-5 shrink-0 text-gold drop-shadow sm:inline-block" />
            <p className="max-w-[275px] font-heading text-[10.5px] font-black uppercase leading-[1.45] tracking-[0.14em] text-[#F8E2AC] drop-shadow-sm sm:max-w-none sm:text-[13px] sm:leading-normal sm:tracking-[0.22em] md:text-[14px]">
              NOMINATE TO INTERNATIONAL AWARD FOR BUSINESS EXCELLENCE
            </p>
            <Award className="hidden h-5 w-5 shrink-0 text-gold drop-shadow sm:inline-block" />
          </div>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-2 gap-px bg-gold/25 sm:bg-gold/20 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-gradient-to-b from-white to-[#FCF9F2] px-3 py-4 text-center sm:bg-white sm:bg-none sm:px-4 sm:py-7"
            >
              <p className="font-heading text-[1.75rem] font-bold leading-none text-forest sm:text-4xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 text-[12px] font-bold tracking-tight text-ink sm:mt-1.5 sm:text-sm sm:tracking-normal">
                {s.label}
              </p>
              <p className="mt-0.5 text-[10.5px] font-medium leading-snug text-muted sm:text-xs">
                {s.sub}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
