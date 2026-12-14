import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";
import FeatureStrip from "@/components/ui/FeatureStrip";
import SectionHeader from "@/components/ui/SectionHeader";
import PhotoGallery from "@/components/ui/PhotoGallery";
import ContactActions from "@/components/ui/ContactActions";
import CatalogGrid, { type CatalogItem } from "@/components/catalog/CatalogGrid";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ultraLuxuryFaqs } from "@/data/faqs";
import { ultraLuxuryGallery } from "@/data/catalog";
import { ultraLuxuryProducts } from "@/data/ultraLuxuryData";
import { breadcrumbLd, itemListLd, faqLd } from "@/lib/schema";
import { IoDiamondOutline as LuxuryDiamond } from "react-icons/io5";
import {
  LuLightbulb as Light,
  LuRuler as Ruler,
  LuShieldCheck as ShieldCheck,
  LuUtensils as Dining,
  LuWine as Bar,
  LuBuilding2 as Building,
  LuGem as Gem,
  LuCrown as Crown,
  LuPalette as Palette,
} from "react-icons/lu";

export const metadata: Metadata = {
  title: "Ultra Luxury Products – Blue & Light Yellow Backlit Translucent Islands",
  description:
    "Explore bespoke Ultra Luxury backlit translucent crystal dining islands, bar counters and sculpted statement surfaces in signature Blue and Light Yellow editions from Dholpurstones.com.",
  alternates: {
    canonical: "/ultra-luxury",
  },
  openGraph: {
    title: "Ultra Luxury Products | Dholpurstones.com",
    description:
      "Bespoke Blue & Light Yellow backlit translucent crystal dining islands, waterfall counters and sculpted raw-edge stone masterpieces.",
    url: "/ultra-luxury",
    siteName: "Dholpurstones.com",
    images: [
      {
        url: "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.21 PM.jpeg",
        width: 1200,
        height: 630,
        alt: "Ultra Luxury Blue backlit translucent crystal island dining table",
      },
    ],
  },
};

const items: CatalogItem[] = ultraLuxuryProducts.map((p) => ({
  id: p.id,
  name: p.name,
  badge: p.badge,
  meta: p.meta,
  subtitle: p.subtitle,
  image: p.image,
  images: p.images,
  desc: p.desc,
  specs: p.specs,
  highlights: p.highlights,
  waMsg: p.waMsg,
}));

const applications = [
  {
    icon: Dining,
    title: "Statement Dining Islands",
    desc: "Monolithic glowing dining tables with raw sculpted edges that anchor luxury villas and penthouses.",
  },
  {
    icon: Bar,
    title: "Illuminated Bar Counters",
    desc: "Backlit translucent crystal bar fronts and entertainment islands crafted for private lounges & hospitality.",
  },
  {
    icon: Building,
    title: "Penthouse Kitchens",
    desc: "Waterfall kitchen islands engineered with flush induction cutouts and durable sealed mirror surfaces.",
  },
  {
    icon: Crown,
    title: "VIP Reception Desks",
    desc: "High-impact backlit stone concierge and lobby counters for luxury hotels, corporate towers & showrooms.",
  },
  {
    icon: Palette,
    title: "Blue & Light Yellow Editions",
    desc: "Curated sapphire-blue, ice-blue and champagne light-yellow palettes matched to your interior lighting.",
  },
  {
    icon: Gem,
    title: "Natural Raw-Cut Contours",
    desc: "Hand-chiseled geological edges contrasted with mirror-gloss tabletops for unmistakable exclusivity.",
  },
];

export default function UltraLuxuryPage() {
  return (
    <main className="min-h-screen bg-ivory text-ink selection:bg-gold selection:text-forest">
      <Navbar />

      <PageHero
        eyebrow="Bespoke Backlit Creations"
        title="Ultra Luxury"
        accent="Products"
        description="Monolithic backlit translucent crystal dining islands, waterfall counters and raw-edge statement tables — curated in signature Blue and Light Yellow editions."
        image="/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.21 PM.jpeg"
        crumbs={[{ label: "Products", href: "/products" }, { label: "Ultra Luxury Products" }]}
      >
        <ContactActions
          cta="Ultra Luxury hero"
          topic="Ultra Luxury Products"
          size="lg"
          layout="row"
          className="sm:justify-start"
        />
      </PageHero>

      <FeatureStrip
        items={[
          { icon: LuxuryDiamond, title: "Ultra Luxury", text: "One-of-a-kind statement islands" },
          { icon: Light, title: "Backlit Ready", text: "360° integrated LED glow" },
          { icon: ShieldCheck, title: "Sealed Mirror Top", text: "Stain & heat resistant finish" },
          { icon: Ruler, title: "Bespoke Sizing", text: "Tailored lengths & edge profiles" },
        ]}
      />

      <section id="collection" className="section-y relative overflow-hidden bg-ivory pattern-dots">
        <span id="blue" className="scroll-mt-28" aria-hidden="true" />
        <span id="light-yellow" className="scroll-mt-28" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeader
            eyebrow="Ultra Luxury Collection"
            title="Bespoke Backlit Crystal Islands"
            subtitle="Explore all Ultra Luxury translucent crystal designs — tap any creation to view full specifications, or message us on WhatsApp for custom sizing and pricing."
          />
          <CatalogGrid items={items} ctaPrefix="Ultra Luxury" cols="sm:grid-cols-2 max-w-5xl mx-auto" />
        </div>
      </section>

      <section className="section-y relative overflow-hidden bg-forest bg-stone-grain pattern-jali">
        <div className="container-x relative">
          <SectionHeader
            tone="dark"
            eyebrow="Architectural Applications"
            title="Where Ultra Luxury Shines"
            subtitle="Engineered for landmark residences, penthouses and bespoke hospitality spaces."
          />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((u) => {
              const Icon = u.icon;
              return (
                <StaggerItem key={u.title}>
                  <div className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition-colors hover:border-gold/50 sm:p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-forest">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-heading text-[15px] font-bold uppercase tracking-wide text-white">
                      {u.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-white/70">{u.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section
        id="ultra-luxury-gallery"
        className="section-y relative overflow-hidden bg-ivory pattern-dots"
      >
        <div className="container-x relative">
          <SectionHeader
            eyebrow="Visual Showcase"
            title="Ultra Luxury Gallery"
            subtitle="Explore every bespoke backlit translucent stone creation in our Ultra Luxury portfolio — tap any photo to view full size."
          />
          <PhotoGallery photos={ultraLuxuryGallery} />
        </div>
      </section>

      <FaqSection faqs={ultraLuxuryFaqs} title="Ultra Luxury Questions" tone="white" />

      <CtaBand
        title="Commission Your Ultra Luxury Piece"
        text="Share your preferred edition (Blue or Light Yellow), dimensions and project city for a bespoke fabrication quote."
        topic="Ultra Luxury Products"
        cta="Ultra Luxury bottom band"
      />

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Products", path: "/products" },
            { name: "Ultra Luxury Products", path: "/ultra-luxury" },
          ]),
          itemListLd(
            "Ultra Luxury Products",
            ultraLuxuryProducts.map((p) => ({
              name: p.name,
              description: p.subtitle,
              image: p.image,
              path: `/ultra-luxury#${p.tab}`,
            }))
          ),
          faqLd(ultraLuxuryFaqs),
        ]}
      />

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
