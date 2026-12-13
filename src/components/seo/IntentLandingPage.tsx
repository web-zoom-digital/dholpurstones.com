import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import EnquiryButton from "@/components/ui/EnquiryButton";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import CtaBand from "@/components/ui/CtaBand";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SEO_LANDINGS, SEO_LANDING_LIST, type SeoLandingSpec } from "@/data/seoLandings";
import { ALL_BLOG_POSTS } from "@/data/blogData";
import { categories, PHONE_PRIMARY, EMAIL, waLink } from "@/data/catalog";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/schema";
import { SITE_URL, SITE_NAME, CORE_KEYWORDS, absoluteUrl } from "@/lib/site";
import {
  LuArrowRight as ArrowRight,
  LuCircleCheck as Check,
  LuPhone as Phone,
  LuMapPin as MapPin,
  LuBookOpen as BookOpen,
  LuSparkles as Sparkles,
  LuMessageSquareText as Enquiry,
} from "react-icons/lu";

export function buildLandingMetadata(slug: string): Metadata {
  const page = SEO_LANDINGS[slug];
  return {
    title: page.title,
    description: page.description,
    keywords: [...page.keywords, ...CORE_KEYWORDS.slice(0, 10)],
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `/${page.slug}`,
      siteName: SITE_NAME,
      title: page.title,
      description: page.description,
      images: [
        {
          url: page.heroImage,
          width: 1200,
          height: 675,
          alt: `${page.heroTitle} ${page.heroAccent}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [page.heroImage],
    },
  };
}

export default function IntentLandingPage({ slug }: { slug: string }) {
  const page: SeoLandingSpec = SEO_LANDINGS[slug];
  const guides = page.guideSlugs
    .map((s) => ALL_BLOG_POSTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const sisters = page.relatedLandingSlugs
    .map((s) => SEO_LANDINGS[s])
    .filter((s): s is SeoLandingSpec => Boolean(s));

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/${page.slug}`)}#service`,
    name: page.title,
    description: page.description,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "Delhi" },
      { "@type": "City", name: "New Delhi" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "City", name: "Noida" },
      { "@type": "City", name: "Faridabad" },
      { "@type": "City", name: "Dholpur" },
      { "@type": "Country", name: "India" },
    ],
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      areaServed: "India",
    },
  };

  return (
    <main className="min-h-screen bg-ivory text-ink selection:bg-gold selection:text-forest">
      <Navbar />

      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        accent={page.heroAccent}
        description={page.heroDescription}
        image={page.heroImage}
        crumbs={[{ label: page.crumbLabel }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={waLink(page.waMessage)} variant="whatsapp" size="lg">
            <WhatsAppIcon className="h-[18px] w-[18px] fill-current" size={18} />
            WhatsApp Now ({PHONE_PRIMARY})
          </Button>
          <Button href="tel:+919414945457" variant="gold" size="lg">
            <Phone className="h-[18px] w-[18px]" />
            Call {PHONE_PRIMARY}
          </Button>
          <EnquiryButton
            variant="outline-light"
            size="lg"
            cta={`${page.slug} hero`}
            product={`${page.heroTitle} ${page.heroAccent}`}
            className="w-full sm:w-auto"
          >
            <Enquiry className="h-[18px] w-[18px]" />
            Send Enquiry
          </EnquiryButton>
        </div>
      </PageHero>

      {/* Direct Answer Block for AEO / AI Overview Citations */}
      <section className="section-y bg-white">
        <div className="container-x">
          <Reveal className="rounded-[1.75rem] border border-gold/45 bg-ivory p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-deep">
                <Sparkles className="h-4 w-4" /> Quick Verified Quarry Summary
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                <MapPin className="h-3.5 w-3.5 text-gold-deep" /> Mothiyapura Road, Dholpur 328026 (Estd. 1953)
              </span>
            </div>
            <h2 className="mt-3 font-heading text-xl font-bold tracking-wide text-ink sm:text-2xl">
              {page.directAnswerHeading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink/85 sm:text-[16.5px]">
              {page.directAnswer}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {page.quickFacts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-black/[0.06] bg-white p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gold-deep">{f.label}</p>
                  <p className="mt-1 text-[14px] font-bold leading-snug text-ink">{f.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Strategic Advantages */}
      <section className="section-y bg-ivory pattern-dots">
        <div className="container-x">
          <SectionHeader
            eyebrow={page.highlightsEyebrow}
            title={page.highlightsTitle}
            subtitle={page.highlightsSubtitle}
          />
          <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {page.highlights.map((h) => (
              <StaggerItem key={h.title}>
                <div className="h-full rounded-[1.5rem] border border-black/[0.06] bg-white p-5 shadow-sm transition-shadow hover:shadow-lg sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-gold">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-[15px] font-bold uppercase tracking-wide text-ink">
                    {h.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{h.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Structured Comparison / Specification Table (AEO & Technical Clarity) */}
      <section className="section-y bg-white">
        <div className="container-x">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold tracking-wide text-ink sm:text-3xl">
              {page.tableHeading}
            </h2>
            <p className="mt-2 max-w-3xl text-[15px] text-muted">{page.tableCaption}</p>
            <div className="mt-6 overflow-x-auto rounded-[1.5rem] border border-black/[0.08] bg-white shadow-sm">
              <table className="w-full min-w-[560px] text-left text-[14px]">
                <thead>
                  <tr className="bg-forest text-white">
                    {page.tableHeaders.map((h) => (
                      <th key={h} className="p-4 text-[12px] font-bold uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.tableRows.map((r, ri) => (
                    <tr key={ri} className={ri % 2 ? "bg-ivory/65" : "bg-white"}>
                      {r.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`p-4 align-top ${ci === 0 ? "font-bold text-ink" : "text-muted"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Direct Stone Collections Internal Linking Hub */}
      <section className="section-y bg-forest bg-stone-grain pattern-jali text-white">
        <div className="container-x">
          <SectionHeader
            tone="dark"
            eyebrow="Browse Ready Inventory"
            title="Stone Collections Dispatched Directly"
            subtitle="Explore every natural stone category available from our Dholpur, Sikandra and Kishangarh units."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={c.href}
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur transition-colors hover:border-gold/60"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gold/30">
                  <Image src={c.image} alt={c.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-sm font-bold uppercase tracking-wide text-white group-hover:text-gold">
                    {c.name}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-white/70">{c.blurb}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related Buying Guides + Interlinking to Sister Landing Pages */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeader
            eyebrow="Deep Guides & Regional Pages"
            title="Read Related Guides & Direct Quarry Pages"
            subtitle="Detailed buying checklists, rates per sq ft breakdown, and regional dispatch hubs."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/blog/${g.slug}`}
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-black/[0.06] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={g.featuredImage}
                    alt={g.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-deep">
                    <BookOpen className="h-3.5 w-3.5" /> {g.category}
                  </span>
                  <h3 className="mt-2 font-heading text-[15px] font-bold leading-snug text-ink group-hover:text-forest">
                    {g.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted">{g.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-[1.5rem] border border-black/[0.06] bg-white p-6">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-gold-deep">
              Explore Direct Sourcing Hubs
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {sisters.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${s.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-ivory px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-gold hover:bg-forest hover:text-gold"
                >
                  {s.crumbLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
              {SEO_LANDING_LIST.length > 0 && (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-gold/15 px-4 py-2 text-xs font-bold text-forest transition-colors hover:bg-gold"
                >
                  Direct Quarry Contact ({PHONE_PRIMARY} / {EMAIL})
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Visible AEO FAQ Accordion */}
      <section className="section-y bg-white">
        <div className="container-x max-w-4xl">
          <SectionHeader eyebrow="Quick Answers" title="Frequently Asked Questions" />
          <div className="space-y-3">
            {page.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-black/[0.07] bg-ivory p-5 open:border-gold/50 open:bg-white open:shadow-md"
              >
                <summary className="cursor-pointer list-none font-heading text-[15px] font-bold text-ink marker:hidden sm:text-[16px]">
                  {f.q}
                </summary>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted sm:text-[15.5px]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Contact ${page.crumbLabel} Desk Directly`}
        text="Share your stone colour, size, thickness and city — our quarry team replies on WhatsApp or call with pricing & samples."
        topic={page.ctaTopic}
        cta={page.ctaLabel}
      />

      <JsonLd
        data={[
          webPageLd({ name: page.title, description: page.description, path: `/${page.slug}` }),
          breadcrumbLd([{ name: page.crumbLabel, path: `/${page.slug}` }]),
          serviceLd,
          faqLd(page.faqs),
        ]}
      />

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
