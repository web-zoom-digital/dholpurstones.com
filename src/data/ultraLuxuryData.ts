export type UltraLuxuryTabId = "blue" | "light-yellow";

export interface UltraLuxuryProduct {
  id: string;
  tab: UltraLuxuryTabId | "rose";
  tabLabel: "Blue" | "Light Yellow" | "Rose";
  name: string;
  badge: string;
  meta: string;
  subtitle: string;
  image: string;
  images?: string[];
  desc: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  waMsg: string;
}

export const ULTRA_LUXURY_TABS: {
  id: UltraLuxuryTabId;
  label: "Blue" | "Light Yellow";
  eyebrow: string;
  swatchClass: string;
  description: string;
}[] = [
  {
    id: "blue",
    label: "Blue",
    eyebrow: "Sapphire & Ice-Blue Backlit Crystal",
    swatchClass: "bg-gradient-to-br from-[#38BDF8] via-[#1D4ED8] to-[#0B2A5B]",
    description:
      "Luminous deep sapphire and arctic ice-blue translucent crystal slabs engineered with full-depth LED illumination and sculpted raw-cut edges.",
  },
  {
    id: "light-yellow",
    label: "Light Yellow",
    eyebrow: "Champagne & Warm Amber Crystal",
    swatchClass: "bg-gradient-to-br from-[#FEF08A] via-[#F5D061] to-[#C5A15A]",
    description:
      "Soft sunlit champagne and light-yellow translucent crystal islands that radiate a warm golden ambiance across luxury dining rooms and penthouses.",
  },
];

export const ultraLuxuryProducts: UltraLuxuryProduct[] = [
  {
    id: "royal-blue-crystal-island",
    tab: "blue",
    tabLabel: "Blue",
    name: "Royal Blue Backlit Crystal Dining Island",
    badge: "BLUE EDITION • BACKLIT",
    meta: "Sapphire Translucent Crystal & Raw Edge",
    subtitle: "Monolithic glowing sapphire-blue agate & crystal statement dining island",
    image: "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.21 PM.jpeg",
    images: [
      "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.21 PM.jpeg",
      "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.23 PM.jpeg",
    ],
    desc: "Crafted for ultra-luxury villas, penthouses and flagship hospitality lounges, this monolithic Royal Blue Backlit Crystal Dining Island pairs high-clarity translucent sapphire mineral formations with a hand-sculpted raw crystalline edge and gold-rimmed geological contour.",
    specs: [
      { label: "Edition", value: "Blue Ultra Luxury Collection" },
      { label: "Surface Material", value: "Translucent Sapphire Crystal & Mineral Composite" },
      { label: "Illumination", value: "360° Full-Depth Integrated LED Backlighting" },
      { label: "Edge Profile", value: "Hand-Sculpted Natural Raw Crystalline Edge" },
      { label: "Finish", value: "Mirror High-Gloss Polished Top" },
      { label: "Custom Sizes", value: "8 Ft to 16 Ft Dining Islands & Bar Counters" },
    ],
    highlights: [
      "Dramatic deep-ocean blue luminosity with natural crystalline veining",
      "Integrated low-heat, dimmable LED backlighting system",
      "Bespoke length, width and waterfall base geometry tailored to your floor plan",
      "Stain-resistant, heat-tolerant sealed mirror-gloss top surface",
    ],
    waMsg:
      "Hello Dholpurstones.com, I am interested in the Royal Blue Backlit Crystal Dining Island from your Ultra Luxury collection.",
  },
  {
    id: "arctic-ice-blue-island",
    tab: "blue",
    tabLabel: "Blue",
    name: "Arctic Ice-Blue Translucent Waterfall Island",
    badge: "BLUE EDITION • WATERFALL",
    meta: "Cool Ice-Blue Crystalline Monolith",
    subtitle: "Frosted glacier ice-blue backlit kitchen & entertaining island",
    image: "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.23 PM.jpeg",
    images: [
      "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.23 PM.jpeg",
      "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.21 PM.jpeg",
    ],
    desc: "Inspired by glacial ice formations, the Arctic Ice-Blue Translucent Waterfall Island combines crisp white-veined marble countertops with sculpted, glowing ice-blue crystalline waterfall legs for penthouse kitchens and luxury sky-bars.",
    specs: [
      { label: "Edition", value: "Blue Ultra Luxury Collection" },
      { label: "Surface Material", value: "Ice-Blue Translucent Quartzite & Crystal" },
      { label: "Illumination", value: "Cool White / Ice-Blue LED Diffuser Core" },
      { label: "Edge Profile", value: "Sculpted Glacier Waterfall & Mitered Top" },
      { label: "Finish", value: "Polished Countertop with Textured Crystal Base" },
      { label: "Applications", value: "Penthouse Kitchens, Sky Bars & Yacht Lounges" },
    ],
    highlights: [
      "Crystalline waterfall facade glows evenly from floor to countertop",
      "Engineered cutouts for designer induction hobs and undermount sinks",
      "High structural density for heavy everyday culinary & entertaining use",
      "Delivered in custom crating with full installation support",
    ],
    waMsg:
      "Hello Dholpurstones.com, I am interested in the Arctic Ice-Blue Translucent Waterfall Island from your Ultra Luxury collection.",
  },
  {
    id: "champagne-light-yellow-island",
    tab: "light-yellow",
    tabLabel: "Light Yellow",
    name: "Champagne Light Yellow Backlit Crystal Island",
    badge: "LIGHT YELLOW EDITION • BACKLIT",
    meta: "Warm Champagne & Honey Amber Crystal",
    subtitle: "Luminous light-yellow backlit dining & bar island with raw sculpted edge",
    image: "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.22 PM (1).jpeg",
    images: [
      "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.22 PM (1).jpeg",
    ],
    desc: "An understated masterpiece of warm architectural luxury. The Champagne Light Yellow Backlit Crystal Island radiates soft honeyed-ivory and pale amber light through cloud-like translucent mineral veins, complete with a flush-integrated cooktop zone and organic raw-cut silhouette.",
    specs: [
      { label: "Edition", value: "Light Yellow Ultra Luxury Collection" },
      { label: "Surface Material", value: "Translucent Champagne Amber Crystal" },
      { label: "Illumination", value: "Warm 2700K–3000K Dimmable LED Backlighting" },
      { label: "Edge Profile", value: "Organic Hand-Carved Raw Mineral Contour" },
      { label: "Finish", value: "Ultra-Smooth High-Reflectance Mirror Polish" },
      { label: "Custom Sizes", value: "Bespoke Dining, Kitchen & Lounge Dimensions" },
    ],
    highlights: [
      "Soft light-yellow and champagne glow complements gold & warm timber interiors",
      "Seamless translucent monolithic waterfall apron with natural rock texture",
      "Compatible with flush-mounted induction zones and recessed service trays",
      "Custom thickness, colour temperature and seating overhangs fabricated to order",
    ],
    waMsg:
      "Hello Dholpurstones.com, I am interested in the Champagne Light Yellow Backlit Crystal Island from your Ultra Luxury collection.",
  },
  {
    id: "imperial-rose-crystal-bar",
    tab: "rose",
    tabLabel: "Rose",
    name: "Imperial Rose Backlit Crystal Bar Island",
    badge: "ROSE EDITION • BACKLIT",
    meta: "Translucent Rose Quartz & Raw Edge",
    subtitle: "Statement magenta-rose backlit translucent crystal bar & lounge counter",
    image: "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.22 PM.jpeg",
    images: [
      "/ultra-luxury/WhatsApp Image 2026-12-13 at 9.10.22 PM.jpeg",
    ],
    desc: "Designed for private entertainment lounges, penthouse bars and luxury hospitality venues, the Imperial Rose Backlit Crystal Bar Island pairs vibrant translucent rose-crystalline depth with a dramatic hand-chiseled monolithic apron and mirror-polished top.",
    specs: [
      { label: "Edition", value: "Rose Ultra Luxury Collection" },
      { label: "Surface Material", value: "Translucent Rose Crystal Composite" },
      { label: "Illumination", value: "Full-Depth Integrated LED Backlighting" },
      { label: "Edge Profile", value: "Hand-Chiseled Raw Crystalline Apron" },
      { label: "Finish", value: "High-Gloss Polished Bar Countertop" },
      { label: "Custom Sizes", value: "Bespoke Bar, Island & Lounge Dimensions" },
    ],
    highlights: [
      "Vivid translucent rose glow engineered for evening lounge ambiance",
      "Sculpted raw mineral front paired with seamless bar-height countertop",
      "Sealed stain-resistant surface tailored for hospitality & residential bars",
      "Fabricated to custom architectural drawings with export-ready crating",
    ],
    waMsg:
      "Hello Dholpurstones.com, I am interested in the Imperial Rose Backlit Crystal Bar Island from your Ultra Luxury collection.",
  },
];
