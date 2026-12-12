"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  LuArrowRight as ArrowRight,
  LuAward as Award,
  LuMapPin as MapPin,
  LuPhone,
  LuMessageSquareText,
} from "react-icons/lu";
import EnquiryButton from "./ui/EnquiryButton";
import WhatsAppIcon from "./WhatsAppIcon";
import Button from "./ui/Button";
import { waLink } from "@/data/catalog";

const ease = [0.16, 1, 0.3, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export default function Hero() {
  return (
    <section className="pattern-jali relative isolate overflow-hidden rounded-b-[2rem] sm:rounded-b-[3.5rem] bg-forest-deep">
      {/* Background — slow Ken Burns zoom */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      >
        <Image
          src="/assets/garg/dholpur-stones-mobile-hero.jpg"
          alt="Dholpurstones.com – luxury marble, sandstone elevation and farm house stonework"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_18%] sm:hidden"
        />
        <Image
          src="/assets/garg/dholpur-stones-hero-preview.jpg"
          alt="Dholpurstones.com – luxury marble, sandstone elevation and farm house stonework"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center sm:block"
        />
      </motion.div>

      {/* Readability overlays: leave upper mobile showcase clear, darken smoothly under bottom text */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-deep/10 via-forest-deep/20 via-40% to-forest-deep/95 sm:bg-gradient-to-r sm:from-forest-deep/90 sm:via-forest-deep/60 sm:to-forest-deep/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[54%] bg-gradient-to-t from-forest-deep via-forest-deep/82 to-transparent sm:hidden" />

      <div className="container-x flex min-h-[calc(100svh-5.5rem)] flex-col justify-end pb-[76px] pt-44 sm:min-h-[600px] sm:justify-center sm:pb-32 sm:pt-16 lg:min-h-[680px]">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center sm:mx-0 sm:max-w-2xl sm:items-start sm:text-left">
          <motion.div
            {...rise(0.1)}
            className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-2"
          >
            <span className="relative inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-forest-deep/80 px-3 py-1.5 text-[9.5px] leading-tight font-heading font-black uppercase tracking-[0.1em] text-[#F8E2AC] shadow-[0_0_24px_rgba(232,201,135,0.28)] backdrop-blur-md ring-1 ring-gold/40 sm:gap-2.5 sm:bg-gradient-to-r sm:from-gold/25 sm:via-forest-deep/90 sm:to-gold/25 sm:px-5 sm:py-2.5 sm:text-[12.5px] sm:tracking-[0.18em] md:text-[13px]">
              <Award className="h-3.5 w-3.5 text-gold shrink-0 drop-shadow sm:h-5 sm:w-5" />
              <span className="max-w-[235px] sm:max-w-none">NOMINATE TO INTERNATIONAL AWARD FOR BUSINESS EXCELLENCE</span>
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.2)}
            className="mt-2.5 font-heading text-[1.22rem] font-bold uppercase leading-[1.18] tracking-[0.015em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.65)] sm:mt-5 sm:text-[2.6rem] sm:leading-[1.2] sm:tracking-[0.02em] lg:text-[3.1rem]"
          >
            Dholpur Sandstone <span className="text-[#E8C987]">Quarry Owner</span> &amp; Front Elevation Specialist
          </motion.h1>

          <motion.p
            {...rise(0.32)}
            className="mt-2 max-w-[335px] text-[12px] leading-[1.42] text-white/85 sm:mt-5 sm:max-w-xl sm:text-lg sm:leading-relaxed sm:text-white/80"
          >
            Sandstone, marble and semi-precious stones from our own mines — plus luxury farm house and garden stonework. Serving India and the world since 1953.
          </motion.p>

          <motion.div {...rise(0.44)} className="mt-3.5 w-full max-w-md sm:mt-8 sm:max-w-none">
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              <EnquiryButton
                variant="gold"
                size="lg"
                cta="Homepage hero"
                className="col-span-2 w-full !min-h-[42px] !py-2 !text-[13.5px] sm:w-auto sm:!min-h-[52px] sm:!py-3.5 sm:!text-[15px]"
              >
                <LuMessageSquareText className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                Get a Free Quote
              </EnquiryButton>
              <Button
                href={waLink("Hello Dholpurstones.com, I would like to get a quote for natural stone.")}
                variant="whatsapp"
                size="lg"
                className="w-full !min-h-[40px] !py-2 !text-[13px] sm:w-auto sm:!min-h-[52px] sm:!py-3.5 sm:!text-[15px]"
              >
                <WhatsAppIcon className="h-4 w-4 fill-current sm:h-[18px] sm:w-[18px]" size={18} />
                WhatsApp
              </Button>
              <Button
                href="tel:+919414945457"
                variant="outline-light"
                size="lg"
                className="w-full !min-h-[40px] !py-2 !text-[13px] sm:w-auto sm:!min-h-[52px] sm:!py-3.5 sm:!text-[15px]"
              >
                <LuPhone className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                Call Now
              </Button>
            </div>
            <Link
              href="/products"
              className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-gold transition-colors hover:text-white sm:mt-4 sm:text-[14px]"
            >
              Explore our collections
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </motion.div>

          <motion.p
            {...rise(0.56)}
            className="mt-2 flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-white/70 sm:mt-6 sm:text-[12px] sm:text-white/65"
          >
            <MapPin className="h-3 w-3 text-gold sm:h-3.5 sm:w-3.5" />
            Dholpur &bull; Sikandra &bull; Kishangarh &bull; Canada
          </motion.p>
        </div>
      </div>
    </section>
  );
}
