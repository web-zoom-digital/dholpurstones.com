import { PHONE_PRIMARY } from "@/data/catalog";

export interface PageIntentInfo {
  label: string;
  whatsappMessage: string;
}

const ROUTE_INTENTS: Record<string, PageIntentInfo> = {
  "/": {
    label: "Homepage",
    whatsappMessage: `Hello Dholpurstones.com (${PHONE_PRIMARY}), I visited your website and would like to enquire about Dholpur sandstone, marble, or stone supply.`,
  },
  "/dholpur-stone-dealers": {
    label: "Dholpur Stone Dealers",
    whatsappMessage:
      "Hello Dholpurstones.com, I am looking for a direct Dholpur stone dealer (near me / contact enquiry). Please share available stone varieties, sizes, wholesale prices, and dispatch options.",
  },
  "/dholpur-stone-dealers-in-delhi": {
    label: "Dholpur Stone Dealers in Delhi NCR",
    whatsappMessage:
      "Hello Dholpurstones.com, I am enquiring from your Delhi NCR page (Dholpur stone dealers & suppliers in Delhi / Gurugram / Noida). Please share rates, samples, and delivery time from Dholpur to my site.",
  },
  "/dholpur-stone-supplier": {
    label: "Dholpur Stone Supplier",
    whatsappMessage:
      "Hello Dholpurstones.com, I need a reliable wholesale Dholpur stone supplier for my project. Please share bulk rates, thickness options, and lead time.",
  },
  "/dholpur-stone-manufacturers": {
    label: "Dholpur Stone Manufacturers",
    whatsappMessage:
      "Hello Dholpurstones.com, I want factory-direct rates from Dholpur stone manufacturers (mine owners). Please share slab/tile/CNC cutting specifications and MOQ.",
  },
  "/dholpur-red-sandstone": {
    label: "Dholpur Red Sandstone",
    whatsappMessage:
      "Hello Dholpurstones.com, I am enquiring specifically for Dholpur Red / Agra Red Sandstone (dealer & manufacturer direct). Please share block, slab, tile rates and finishes.",
  },
  "/sandstone": {
    label: "Dholpur Sandstone Catalogue",
    whatsappMessage:
      "Hello Dholpurstones.com, I am viewing Dholpur Sandstone varieties (Agra Red, Beige, Pink, Chocolate, Mint). Please share rates and samples.",
  },
  "/wall-cladding": {
    label: "Natural Stone Wall Cladding",
    whatsappMessage:
      "Hello Dholpurstones.com, I am enquiring about architectural stone wall cladding (rockface, CNC fluted, ledgestone, mosaic). Please share designs and rates.",
  },
  "/farmhouse-gardens": {
    label: "Farm House & Garden Stonework",
    whatsappMessage:
      "Hello Dholpurstones.com, I am planning Farm House & Garden stonework (driveways, pool decks, gazebos, fountains) and need design options and pricing.",
  },
  "/articles": {
    label: "Hand-Carved Stone Articles",
    whatsappMessage:
      "Hello Dholpurstones.com, I am enquiring about hand-carved sandstone articles (temples, sculptures, fountains, jalis, lamps) made to size.",
  },
  "/semi-precious": {
    label: "Semi-Precious Stone Slabs",
    whatsappMessage:
      "Hello Dholpurstones.com, I am enquiring about backlit semi-precious gemstone slabs (agate, lapis, jasper, tiger's eye). Please share stock photos and price.",
  },
  "/exclusive-imported": {
    label: "Exclusive & Imported Marble",
    whatsappMessage:
      "Hello Dholpurstones.com, I am enquiring about Exclusive Indian & Imported Exotic Marble slabs. Please share availability and per sq. ft. prices.",
  },
  "/exclusive-imported/white-marble": {
    label: "White Imported Marble",
    whatsappMessage:
      "Hello Dholpurstones.com, I am enquiring about imported White Marble collections (Statuario, Calacatta, Carrara). Please share slab photos and quotes.",
  },
  "/ultra-luxury": {
    label: "Ultra Luxury Products",
    whatsappMessage:
      "Hello Dholpurstones.com, I am enquiring about your Ultra Luxury Products (Blue & Light Yellow backlit translucent crystal islands & tables). Please share availability, custom sizing and pricing.",
  },
  "/products": {
    label: "All Stone Products",
    whatsappMessage:
      "Hello Dholpurstones.com, I am browsing your full product catalogue and need pricing and availability for my project.",
  },
  "/projects": {
    label: "Signature Projects",
    whatsappMessage:
      "Hello Dholpurstones.com, I viewed your architectural & temple projects and want to discuss natural stone supply for an upcoming project.",
  },
  "/contact": {
    label: "Contact & Direct Quarry Quote",
    whatsappMessage:
      "Hello Dholpurstones.com, I am on your Contact page and want to discuss my stone requirement directly with your sales team.",
  },
  "/blog": {
    label: "Stone Guides & Blog",
    whatsappMessage:
      "Hello Dholpurstones.com, I was reading your Stone Guides & Blog and would like expert advice and pricing for my project.",
  },
};

/** Returns a route-specific WhatsApp pre-filled enquiry message so every lead identifies user intent. */
export function getIntentForPath(pathname: string | null | undefined): PageIntentInfo {
  const cleanPath = (pathname || "/").split("?")[0].split("#")[0] || "/";
  if (ROUTE_INTENTS[cleanPath]) return ROUTE_INTENTS[cleanPath];

  if (cleanPath.startsWith("/blog/")) {
    const readableTopic = cleanPath
      .replace("/blog/", "")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      label: readableTopic,
      whatsappMessage: `Hello Dholpurstones.com, I read your article "${readableTopic}" (${cleanPath}) and would like a direct quote / sample consultation.`,
    };
  }

  return ROUTE_INTENTS["/"];
}
