"use client";

import React from "react";
import {
  LuCompass as Compass,
  LuHardHat as HardHat,
  LuSun as Sun,
  LuCircleCheck as Check,
} from "react-icons/lu";
import SectionHeader from "./ui/SectionHeader";
import CatalogGrid, { type CatalogItem } from "./catalog/CatalogGrid";
import { Stagger, StaggerItem } from "./ui/Reveal";

interface LandscapeItem {
  id: string;
  category: string;
  title: string;
  tag: string;
  subtitle: string;
  image: string;
  images?: string[];
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  unoptimized?: boolean;
  provenance: string;
  desc: string;
  idealFor: string;
  specs: { label: string; value: string }[];
  features: string[];
  waMsg: string;
}

const landscapeSolutions: LandscapeItem[] = [
  {
    id: "turnkey-courtyard-stonework",
    category: "farmhouse",
    title: "Palatial Courtyard, Lotus Fountain & Carved Stone Seating",
    tag: "Turnkey Estate Ensemble",
    subtitle: "Sculpted Sandstone Pavilions, Cascading Waterfalls & Floral Seating",
    image: "/garden-stonework/luxury-farmhouse-courtyard-stonework.jpg",
    imageFit: "contain",
    unoptimized: true,
    provenance: "Direct Dholpur Sandstone Quarries & Sikandra Master Ateliers",
    desc: "Complete architectural stone courtyard orchestration for luxury farm houses and country estates — combining hand-carved sandstone gazebos, monumental ribbon sculptures, tiered lotus waterfall cascades, and deeply sculpted floral outdoor sofas, tables, and stone lanterns.",
    idealFor: "Grand Estate Courtyards, Luxury Farm House Lawns, Resort Plazas, Heritage Mansion Gardens",
    specs: [
      { label: "Stone Selection", value: "Dholpur Pink & Beige Sandstone with Black Marble Accents" },
      { label: "Key Elements", value: "Lotus Cascade Fountain, Carved Gazebo, Ribbon Monolith & Stone Sofa Set" },
      { label: "Craftsmanship", value: "100% Hand-Chiseled Architectural Relief & Precision Assembly" },
      { label: "Execution", value: "Design, Quarry Fabrication & On-Site Turnkey Installation" },
    ],
    features: [
      "Monolithic sculpted ribbon centerpiece paired with multi-tier lotus waterfall cascades",
      "Hand-carved sandstone chhatri gazebo with fluted columns and decorative cornice work",
      "Bespoke floral-relief carved stone sofa seating, low table, and matching jali lanterns",
      "Coordinated natural stone facade, steps, and paving from a single matched quarry vein",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Turnkey Luxury Farm House Courtyard Stonework, Lotus Fountains & Carved Stone Seating.",
  },
  {
    id: "farmhouse-landscaping",
    category: "farmhouse",
    title: "Cobblestone Carriage Driveways & Portico Courtyards",
    tag: "Heavy-Duty Vehicle Paving",
    subtitle: "Hand-Split Sandstone Cobbles for Axle-Load Entrance Roads",
    image: "/assets/landscaping/landscape_cobblestone_driveway.jpg",
    provenance: "Direct Dholpur Sandstone Strata",
    desc: "Engineered specifically for heavy vehicular traffic — from luxury SUVs to estate service vehicles. Hand-dressed natural sandstone cobblestones laid in fan, herringbone, or linear patterns, creating an aristocratic European manor or royal haveli arrival experience.",
    idealFor: "Estate Driveways, Luxury Farm House Porticos, Luxury Hotel Forecourts, Valet Courtyards",
    specs: [
      { label: "Standard Formats", value: "100x100x50mm, 140x140x60mm & 100x200mm" },
      { label: "Crushing Strength", value: "68–72 MPa (Extreme Axle Load Bearing)" },
      { label: "Jointing Type", value: "Permeable Eco-Grout or Traditional Sand" },
      { label: "Quarry Source", value: "Direct from Dholpur Heavy Strata" },
    ],
    features: [
      "Extreme compressive resistance handles heavy vehicle traffic without sinking or cracking",
      "Naturally textured split finish ensures optimal tire traction during torrential monsoon rains",
      "Permeable joints support natural rainwater drainage and eco-friendly groundwater recharge",
      "Rich natural mineral patina that looks more regal with every passing decade",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Sandstone Cobblestones & Driveway Paving for an estate project.",
  },
  {
    id: "patio-paving",
    category: "flagstones",
    title: "Calibrated Sandstone Flagstones & Paving",
    tag: "High Footfall & Anti-Slip",
    subtitle: "Natural Cleft & Flamed Finish Patio Pavers",
    image: "/assets/landscaping/landscape_patio_paving.jpg",
    provenance: "Direct Sarmathura Quarry Leases",
    desc: "Naturally slip-resistant sandstone flagstones with hand-dressed or machine-sawn edges, tailored for expansive villa patios, garden walkways, open-air courtyards, and palatial terraces. Retains a pleasant cool surface even under intense summer sunlight.",
    idealFor: "Luxury Villa Patios, Hotel Walkways, Heritage Courtyards, Terrace Gardens",
    specs: [
      { label: "Standard Thickness", value: "22mm, 30mm, 40mm & 50mm Calibrated" },
      { label: "Surface Finishes", value: "Natural Cleft, Flamed, Shotblasted, Tumbled" },
      { label: "Slip Rating", value: "Class R11 - R12 Wet Slip Resistance" },
      { label: "Flexural Strength", value: "14.2 MPa (Exceeds ASTM C616)" },
    ],
    features: [
      "Natural cleft anti-slip tactile texture safe for rain and dew",
      "Low thermal absorption keeps stones comfortable under bare feet",
      "Factory thickness calibration (+/-1mm) for rapid, zero-lippage laying",
      "Immune to efflorescence, moss erosion, and desert temperature swings",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Calibrated Sandstone Flagstones & Paving for a landscaping project.",
  },
  {
    id: "pool-coping",
    category: "pool",
    title: "Resort Pool Copings & Non-Slip Decks",
    tag: "Waterproof & Heat-Reflective",
    subtitle: "Bullnosed & Drop-Face Seamless Pool Surrounds",
    image: "/assets/landscaping/landscape_pool_coping.jpg",
    provenance: "Dholpur White & Sandstone Stratum",
    desc: "Engineered stone pool surrounds crafted with smoothly rounded bullnose or modern drop-face edges. Completely non-porous and resistant to chlorinated or saline swimming pool water, providing barefoot safety and royal aesthetics.",
    idealFor: "Resort Infinity Pools, Luxury Farm House Plunges, Spa Wellness Decks, Seaside Villas",
    specs: [
      { label: "Edge Profiles", value: "Full Bullnose, Half Bullnose, Drop-Face / Rebated" },
      { label: "Water Absorption", value: "< 1.15% (Ultra-Dense Siliceous Sandstone)" },
      { label: "Chemical Resistance", value: "100% Resistant to Chlorine & Saltwater Salts" },
      { label: "Sizes", value: "600x300, 600x400, 900x450mm & Custom Radial Arcs" },
    ],
    features: [
      "Satin honed non-slip surface feels luxurious and safe wet or dry",
      "Precision CNC bullnose profiling prevents rough cuts and injuries",
      "Will not heat up like granite or synthetic tiles under midday sun",
      "Custom curved pieces engineered for freeform and kidney swimming pools",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Sandstone Pool Copings & Non-Slip Decks.",
  },
  {
    id: "steps-walling",
    category: "steps",
    title: "Monolithic Garden Steps & Dry Stone Walling",
    tag: "Structural Grade & Rustic Heritage",
    subtitle: "Solid Block Treads & Rustic Terracing Walling",
    image: "/assets/landscaping/landscape_steps_walling.jpg",
    provenance: "Dholpur Heavy Bed Quarries",
    desc: "Massive solid sandstone step treads with rock-faced front edges matched with dry-stacked retaining walling blocks. Engineered to absorb soil lateral pressure on terraced hill slopes while creating lush multi-level landscape architecture.",
    idealFor: "Terraced Estate Gardens, Hillside Villa Transitions, Botanical Parks, Amphitheaters",
    specs: [
      { label: "Step Riser Height", value: "150mm & 180mm Solid Monolithic Stone" },
      { label: "Walling Format", value: "Quarry-Faced Blocks, Random Ashlar, Sawn Beds" },
      { label: "Compressive Strength", value: "68–72 MPa (Crushing load tested)" },
      { label: "Longevity", value: "Multi-Generational (Century+ Weathering Life)" },
    ],
    features: [
      "Massive monolithic block treads with hand-chiseled textured tread faces",
      "Superior shear resistance prevents settling or dislocation over decades",
      "Permeable dry-stone retaining allows natural root breathing and drainage",
      "Harmonizes naturally with outdoor plants, creeping groundcovers & lighting",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Monolithic Steps & Dry Stone Walling for landscape terracing.",
  },
  {
    id: "water-fountains",
    category: "fountains",
    title: "Grand Tiered & Cascading Estate Water Fountains",
    tag: "Master Artisan Centerpieces",
    subtitle: "Tiered Cascading Marble & Sandstone Water Fountains",
    image: "/garden-stonework/luxury-farmhouse-lotus-water-fountain.jpg",
    images: [
      "/garden-stonework/luxury-farmhouse-lotus-water-fountain.jpg",
      "/garden-stonework/luxury-farmhouse-tiered-water-fountain.jpg",
      "/garden-stonework/WhatsApp Image 2026-10-23 at 6.01.43 PM.jpeg",
      "/garden-stonework/WhatsApp Image 2026-10-23 at 6.01.43 PM (1).jpeg",
      "/garden-stonework/WhatsApp Image 2026-10-24 at 12.06.33 PM (1).jpeg",
      "/garden-stonework/WhatsApp Image 2026-10-23 at 6.01.44 PM.jpeg",
    ],
    unoptimized: true,
    provenance: "Sikandra Heritage Sculpting Ateliers & Dholpur Quarries",
    desc: "Monumental natural marble and sandstone centerpiece fountains featuring multi-tiered cascading water spillways, hand-sculpted fluted scalloped basins, rotating polished stone spheres, and precision-carved royal elephant water spouts. Pre-plumbed with concealed internal conduits, creating an acoustic water focal point for prestigious luxury farm house estates.",
    idealFor: "Palatial Courtyards, Estate Driveway Rotundas, Luxury Farm House Lawns, Luxury Hotel Entrances",
    specs: [
      { label: "Crafting Technique", value: "100% Hand Sculpted & Chiseled Monoliths" },
      { label: "Dimensions", value: "Diameters from 8ft to 25ft; Heights up to 18ft" },
      { label: "Materials", value: "A-Grade Makrana White Marble, Dholpur Pink & Beige Sandstone" },
      { label: "Conduits", value: "Concealed Integrated Copper/PVC Core Plumbing" },
    ],
    features: [
      "Multi-tier cascading scalloped basins with central high-pressure water plume",
      "Central polished floating sphere with perimeter acoustic water jets",
      "Hand-chiseled elephant trunk and floral spouts arching into tiered stone pools",
      "Modular inter-locking ring construction for effortless on-site assembly",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Hand-Carved Water Fountains & Tiered Cascades for a luxury farm house project.",
  },
  {
    id: "garden-lanterns",
    category: "lanterns",
    title: "Illuminated Garden Lanterns & Lamp Posts",
    tag: "Pathway & Lawn Lighting",
    subtitle: "Pierced Floral Jali Sandstone Lanterns with Ambient Evening Glow",
    image: "/garden-stonework/luxury-farmhouse-pathway-lamp-post.jpg",
    images: [
      "/garden-stonework/luxury-farmhouse-pathway-lamp-post.jpg",
      "/garden-stonework/WhatsApp Image 2026-10-24 at 12.06.25 PM (1).jpeg",
      "/garden-stonework/sandstone-lantern-lamp-post-lawn.jpg",
      "/garden-stonework/red-sandstone-lantern-posts-pathway.jpg",
    ],
    provenance: "Sikandra Ateliers & Dholpur",
    desc: "Hand-carved sandstone lantern posts with pierced jali panels, lotus-carved shafts and finial tops, made to line luxury farm house driveways, pathways, lawns and entrances. Each post is cut to your height and fitted for an internal LED lamp that casts warm geometric patterns across lawns and flagstones.",
    idealFor: "Luxury Farm House Pathways, Driveway Edges, Lawn Borders, Entrance Gates, Resort Gardens",
    specs: [
      { label: "Stone Options", value: "Dholpur Beige, Agra Red, Dholpur Pink" },
      { label: "Heights", value: "Made to order — share your requirement (2.5ft to 7ft)" },
      { label: "Design", value: "Floral and geometric jali, lotus shaft, finial top" },
      { label: "Finish", value: "Hand-chiselled and honed" },
    ],
    features: [
      "Carved by hand in matching sets for a uniform luxury pathway illumination",
      "Pierced jali panel lets lamp light glow softly with delicate shadow play after dusk",
      "Natural sandstone weathers gracefully outdoors through monsoons and summer heat",
      "Custom heights, patterns and stone colours available to match architecture",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Carved Garden Lanterns & Lamp Posts for my luxury farm house / garden.",
  },
  {
    id: "estate-sculptures",
    category: "sculptures",
    title: "Royal Animal Statues & Guardian Sculptures",
    tag: "Monolithic Hand Carving",
    subtitle: "Guardian Lions, Caparisoned Elephants & Galloping Stallions",
    image: "/garden-stonework/WhatsApp Image 2026-10-24 at 12.06.29 PM.jpeg",
    provenance: "Generational Sikandra Master Sculptors & Dholpur Leases",
    desc: "Monumental natural sandstone sculptures hand-chiseled from single blocks to guard luxury farm house gateways, flank carriage drives, and crown expansive lawns. Features majestic roaring guardian lions on ornate pedestals, royal caparisoned elephants with ornamental hauda relief, and powerful galloping stallions.",
    idealFor: "Estate Entrance Portals, Driveway Rotundas, Luxury Farm House Lawns, Palace Forecourts",
    specs: [
      { label: "Stone Origin", value: "A-Grade Uniform Fine Dholpur Beige & Pink" },
      { label: "Carving Detail", value: "100% Hand-Sculpted Shilpa Shastra Anatomy" },
      { label: "Scale", value: "Life-Size & Monumental (4ft to 10ft Base Heights)" },
      { label: "Durability", value: "All-Weather Exterior Stone, Century+ Lifespan" },
    ],
    features: [
      "Carved from dense, weather-tested Dholpur natural sandstone monoliths",
      "Lifelike muscle anatomy, flowing manes, and royal ceremonial floral regalia",
      "Integrated monolithic carved plinths with decorative lotus and floral friezes",
      "Bespoke commissioned sizing available to match your site architectural drawings",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Hand-Carved Royal Animal Statues & Guardian Sculptures for a luxury farm house project.",
  },
  {
    id: "garden-accents",
    category: "accents",
    title: "Carved Planters, Peacock Basins & Stone Murals",
    tag: "Artisanal Landscape Accents",
    subtitle: "Deep-Relief Ornamental Urns, Peacock Fountains & 3D Wall Reliefs",
    image: "/garden-stonework/luxury-farmhouse-stone-birdbath-4x3.jpg",
    images: [
      "/garden-stonework/luxury-farmhouse-stone-birdbath-4x3.jpg",
      "/garden-stonework/WhatsApp Image 2026-10-24 at 12.06.34 PM.jpeg",
      "/garden-stonework/WhatsApp Image 2026-10-24 at 12.06.25 PM.jpeg",
      "/garden-stonework/WhatsApp Image 2026-10-24 at 12.06.33 PM.jpeg",
    ],
    provenance: "Sikandra Heritage Ateliers",
    desc: "Architectural decorative stonework designed to elevate country estates and resort courtyards. Features hand-carved stone bird baths with resting songbirds, heavy fluted urn planters with deep acanthus leaf carvings, regal paired peacock stone fountains, and 3D high-relief Running Horses stone mural wall panels.",
    idealFor: "Verandah Walkways, Terrace Lawns, Courtyard Accent Walls, Poolside Planters",
    specs: [
      { label: "Formats", value: "Bird Baths, Pedestal Urns, Fountain Basins & Framed Wall Murals" },
      { label: "Finish", value: "Fine Honed, Hand-Chiseled Bas-Relief & Vintage Patina" },
      { label: "Maintenance", value: "Zero Maintenance, Naturally Algae & Frost Resistant" },
      { label: "Customization", value: "Custom Inscriptions, Family Crests & Sizing" },
    ],
    features: [
      "Artisanal hand-carved stone bird baths with sculpted resting songbirds and fluted pedestal",
      "Deep hand-chiseled floral relief urns that thrive in outdoor heat and rain",
      "Carved peacock pair fountains with lotus pedestals creating soothing water sounds",
      "Museum-grade 3D stone murals compatible with flush recessed architectural backlighting",
      "Delivered securely packed in ISPM-15 wooden seaworthy export crates",
    ],
    waMsg: "Hello Dholpurstones.com, I would like to inquire about Carved Stone Bird Baths, Planters, Peacock Basins & Wall Murals for an estate garden.",
  },
];

const stakeholderPillars = [
  {
    title: "For Landscape Architects",
    icon: Compass,
    badge: "Design Precision",
    desc: "Exact CAD hatches, BIM 3D models, and certified mineral laboratory tests to meet stringent architectural specifications.",
    points: [
      "Bespoke radial curves & CNC curved bullnose profiles",
      "Tested compressive strength (68–72 MPa) & ASTM C616 reports",
      "Complimentary physical architectural swatch & sample boxes",
    ],
  },
  {
    title: "For Builders & Contractors",
    icon: HardHat,
    badge: "Site Efficiency",
    desc: "Factory gauge-calibrated tiles and pre-cut stepped blocks guarantee rapid laying with minimal site cutting or material wastage.",
    points: [
      "Calibrated thickness (+/-1mm) for zero-lippage paving",
      "Seaworthy ISPM-15 crating with crane-hoist lifting straps",
      "Direct mine supply for uninterrupted 50,000+ sq ft consistency",
    ],
  },
  {
    title: "For Luxury Estate Owners & Landscapers",
    icon: Sun,
    badge: "Lasting Luxury",
    desc: "Natural sandstone stays cool under summer heat, is non-slip during rains, and develops a richer antique patina year after year.",
    points: [
      "Comfortable barefoot thermal performance under midday sun",
      "Natural cleft non-slip grip (Class R11/R12) for kids & elders",
      "Zero efflorescence or salt degradation across generations",
    ],
  },
];


const items: CatalogItem[] = landscapeSolutions.map((l) => ({
  id: l.id,
  name: l.title,
  badge: l.tag,
  meta: l.subtitle,
  image: l.image,
  images: l.images && l.images.length > 0 ? l.images : [l.image],
  imagePosition: l.imagePosition,
  imageFit: l.imageFit,
  unoptimized: l.unoptimized,
  desc: `${l.desc} Ideal for: ${l.idealFor}.`,
  specs: l.specs,
  highlights: l.features,
  waMsg: l.waMsg,
}));

export default function LandscapingSolutions() {
  return (
    <>
      <section id="landscaping" className="section-y relative overflow-hidden bg-ivory pattern-dots">
        <div className="container-x relative">
          <SectionHeader
            eyebrow="Our Speciality"
            title="Luxury Farm House & Garden Stonework"
            subtitle="Driveways, patios, pool decks, steps, chhatris, lantern posts and fountains — tap any item for details, then enquire, WhatsApp or call us."
          />
          <CatalogGrid items={items} ctaPrefix="Luxury farm house & garden" />
        </div>
      </section>

      <section className="section-y relative overflow-hidden bg-forest bg-stone-grain pattern-jali">
        <div className="container-x relative">
          <SectionHeader
            tone="dark"
            eyebrow="Who We Work With"
            title="Built Around Your Project"
            subtitle="Architects, builders and estate owners all get the same direct-from-mine support."
          />
          <Stagger className="grid gap-4 lg:grid-cols-3">
            {stakeholderPillars.map((p) => {
              const Icon = p.icon;
              return (
                <StaggerItem key={p.title}>
                  <div className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition-colors hover:border-gold/50 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-forest">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gold">{p.badge}</p>
                        <h3 className="font-heading text-[15px] font-bold uppercase tracking-wide text-white">{p.title}</h3>
                      </div>
                    </div>
                    <p className="mt-3 text-[14px] leading-relaxed text-white/70">{p.desc}</p>
                    <ul className="mt-3 space-y-2">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5 text-[13.5px] leading-snug text-white/80">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
    </>
  );
}
