export interface SeoLandingSpec {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  heroEyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  heroImage: string;
  crumbLabel: string;
  waMessage: string;
  ctaLabel: string;
  ctaTopic: string;
  directAnswerHeading: string;
  directAnswer: string;
  quickFacts: { label: string; value: string }[];
  highlightsEyebrow: string;
  highlightsTitle: string;
  highlightsSubtitle: string;
  highlights: { title: string; detail: string }[];
  tableHeading: string;
  tableCaption: string;
  tableHeaders: string[];
  tableRows: string[][];
  guideSlugs: string[];
  relatedLandingSlugs: string[];
  faqs: { q: string; a: string }[];
}

export const SEO_LANDINGS: Record<string, SeoLandingSpec> = {
  "dholpur-stone-dealers": {
    slug: "dholpur-stone-dealers",
    title: "Dholpur Stone Dealers & Direct Quarry Sales Desk | Near You & Contact Number",
    description:
      "Connect directly with India's established Dholpur stone dealers & mine owners since 1953 (B P Garg & Sons). Call +91 94149 45457 for Agra Red, Dholpur Beige, Pink, Chocolate & Mint sandstone at direct factory rates across India.",
    keywords: [
      "dholpur stone dealers",
      "dholpur stone dealers near me",
      "dholpur stone dealers contact number",
      "dholpur stone dealer Rajasthan",
      "authorized dholpur sandstone dealer",
      "dholpur stone wholesale dealers",
      "B P Garg Sons Dholpur phone number",
    ],
    heroEyebrow: "Authorized Mine-Direct Dealer Desk • Estd. 1953",
    heroTitle: "Dholpur Stone",
    heroAccent: "Dealers Direct",
    heroDescription:
      "Skip multiple retail markups. Deal directly with B P Garg & Sons (Dholpurstones.com) — third-generation quarry owners in Dholpur dispatching certified slabs, tiles, CNC elevations and farm house stonework directly to your site.",
    heroImage: "/sandstone/dolpur-beige-sandstone.jpeg",
    crumbLabel: "Dholpur Stone Dealers",
    waMessage:
      "Hello Dholpurstones.com, I am enquiring from your Dholpur Stone Dealers page (/dholpur-stone-dealers). Please share factory-direct rates, samples, and delivery options for my location.",
    ctaLabel: "Dholpur Stone Dealers bottom band",
    ctaTopic: "Dholpur stone dealer enquiry & direct factory rates",
    directAnswerHeading: "Direct Quarry Answer: How to Reach Verified Dholpur Stone Dealers",
    directAnswer:
      "Dholpurstones.com (B P Garg & Sons / Garg Corporation Ltd., Estd. 1953) operates as a direct quarry-owning Dholpur stone dealer located near RAC Line, Mothiyapura Road, Dholpur 328026, Rajasthan. Call or WhatsApp +91 94149 45457 Monday to Saturday (9:00 AM – 7:00 PM IST) for same-day sample dispatch, wholesale rates, and truckload or part-load delivery across India.",
    quickFacts: [
      { label: "Direct Dealer Contact Number", value: "+91 94149 45457 (Phone & WhatsApp)" },
      { label: "Quarry & Sales Yard", value: "Mothiyapura Road, Dholpur 328026, Rajasthan" },
      { label: "Additional Stock & Carving Units", value: "Sikandra (Agra), Kishangarh, Canada" },
      { label: "Primary Stone Range", value: "Agra Red, Beige, Pink, Chocolate & Mint Sandstone" },
    ],
    highlightsEyebrow: "Dealer Comparison",
    highlightsTitle: "Why Architects Choose Mine-Direct Dealers Over Local Traders",
    highlightsSubtitle: "Local city yards frequently mix quarry lots and add 20–35% retail margin.",
    highlights: [
      {
        title: "Single-Batch Shade Consistency",
        detail: "Elevations above 2,000 sq ft require stone cut from the same quarry bench so buff, pink, or red tones stay uniform across floors.",
      },
      {
        title: "Zero Middleman Retail Markup",
        detail: "Dealing directly with the Dholpur mine owner removes two levels of mandi and showroom commission from slabs, tiles, and blocks.",
      },
      {
        title: "Custom Calibration & CNC Profiling",
        detail: "Local stockists only carry 2–3 fixed tile sizes; factory dispatch cuts exact thicknesses (18mm–50mm), fluted panels, jalis, and bullnose coping.",
      },
      {
        title: "Verified Test Reports & Crating",
        detail: "IS 3622 / IS 1121 / IS 1124 compressive strength and water absorption documentation plus timber crating for safe highway transit.",
      },
    ],
    tableHeading: "Mine-Direct Dholpur Dealer vs. Typical Local Retail Dealer",
    tableCaption: "Comparison of sourcing direct from Dholpurstones.com versus buying from intermediate city retail yards.",
    tableHeaders: ["Factor", "Direct From Dholpurstones.com", "Typical City Retail Dealer"],
    tableRows: [
      ["Origin & Traceability", "Direct from proprietary Dholpur quarry benches", "Mixed batches from multiple mandis"],
      ["Pricing Structure", "Factory-gate pricing without trader commission", "Includes transport + yard + showroom margin"],
      ["Available Thicknesses", "18mm, 20mm, 25mm, 30mm, 40mm, 50mm & blocks", "Usually limited to standard 20–25mm stock"],
      ["Front Elevation Finishing", "In-house 8-axis CNC, shotblasted, honed, rockface", "Often outsourced or unavailable in matching colour"],
      ["Minimum Order & Dispatch", "Part-load palletized crates to full 10/12-tyre trucks", "Best only for tiny local patch repairs"],
    ],
    guideSlugs: [
      "dholpur-stone-buyers-guide-colours-uses-price-factors",
      "dholpur-stone-dealers-in-delhi-ncr-direct-quarry-buying-guide",
      "dholpur-stone-manufacturers-in-india-how-to-verify-mine-owner",
    ],
    relatedLandingSlugs: [
      "dholpur-stone-dealers-in-delhi",
      "dholpur-stone-supplier",
      "dholpur-stone-manufacturers",
      "dholpur-red-sandstone",
    ],
    faqs: [
      {
        q: "What is the contact number for direct Dholpur stone dealers?",
        a: "You can call or WhatsApp B P Garg & Sons (Dholpurstones.com) directly on +91 94149 45457 or email gargcorporationltd@gmail.com to speak with our Dholpur quarry sales desk without intermediaries.",
      },
      {
        q: "Can I order Dholpur stone near me if my project is outside Rajasthan?",
        a: "Yes. Because Dholpur sits directly on NH-44 (North-South Corridor), we dispatch palletized crates and full trucks directly from our Dholpur factory to Delhi NCR, Haryana, UP, Punjab, Maharashtra, Gujarat, Karnataka, Telangana, and pan-India.",
      },
      {
        q: "Do direct Dholpur stone dealers supply samples before bulk ordering?",
        a: "Yes. Share your target colour (Beige, Agra Red, Pink, Chocolate, or Mint) and surface finish on WhatsApp, and we dispatch courier hand-samples along with high-resolution lot photos and videos from our yard.",
      },
      {
        q: "What stone thicknesses and sizes do Dholpur dealers keep ready?",
        a: "We keep calibrated tiles in 300x300, 600x300, 600x600, and 600x900 mm as well as large gangsaw slabs in 20mm, 25mm, 30mm, 40mm, and 50mm thicknesses, plus custom blocks up to 3 meters.",
      },
    ],
  },

  "dholpur-stone-dealers-in-delhi": {
    slug: "dholpur-stone-dealers-in-delhi",
    title: "Dholpur Stone Dealers, Supplier & Manufacturer in Delhi NCR | Direct Dispatch",
    description:
      "Searching for Dholpur stone dealers, suppliers, or manufacturers in Delhi? Order directly from Dholpur mine owners (240 km via NH-44 — 4 to 5 hr truck delivery) to Chattarpur, Sainik Farms, Gurugram, Noida & Delhi NCR. Call +91 94149 45457.",
    keywords: [
      "dholpur stone dealers in delhi",
      "dholpur stone supplier in delhi",
      "dholpur stone manufacturers in delhi",
      "dholpur sandstone dealer Chattarpur",
      "dholpur stone Gurugram Noida Faridabad",
      "dholpur beige elevation stone Delhi NCR",
      "farm house stone supplier South Delhi",
    ],
    heroEyebrow: "Delhi NCR Priority Dispatch • 240 km Direct Via NH-44",
    heroTitle: "Dholpur Stone Dealers",
    heroAccent: "In Delhi NCR",
    heroDescription:
      "Serving South Delhi farmhouses, Chattarpur, Sainik Farms, Lutyens' restorations, Gurugram, Noida and Faridabad with 4–5 hour highway dispatch straight from our Dholpur mines — saving 25%–35% vs Delhi mandi stockists.",
    heroImage: "/assets/blog/dholpur-beige-facade.jpg",
    crumbLabel: "Delhi NCR Supply",
    waMessage:
      "Hello Dholpurstones.com, I am enquiring from your Delhi NCR page (Dholpur stone dealers & suppliers in Delhi). My project is in Delhi / NCR — please share rates, sample availability, and truck delivery schedule.",
    ctaLabel: "Delhi NCR stone inquiry bottom band",
    ctaTopic: "Dholpur stone delivery in Delhi, Gurugram, Noida & NCR",
    directAnswerHeading: "Direct Quarry Answer: Dholpur Stone Supply in Delhi & NCR",
    directAnswer:
      "Dholpurstones.com dispatches direct quarry-to-site truckloads from Dholpur (240 km south of New Delhi on NH-44) to every Delhi NCR zone within 4–6 hours. Whether you are building a Chattarpur or Westend farmhouse elevation, a Gurugram commercial facade, or a Noida villa driveway, call +91 94149 45457 for Delhi NCR factory-direct quotes with zero Mangolpuri or Chattarpur trader markup.",
    quickFacts: [
      { label: "Highway Transit to Delhi", value: "240 km via NH-44 / Yamuna Expressway (~4–5 hours)" },
      { label: "Delhi NCR Delivery Desk", value: "+91 94149 45457 (Call & WhatsApp)" },
      { label: "NCR Coverage Zones", value: "Chattarpur, Sainik Farms, Vasant Vihar, Gurugram, Noida, Faridabad" },
      { label: "Popular NCR Applications", value: "Beige Front Elevations, Red Sandstone Paving, Driveway Cobbles, Pool Coping" },
    ],
    highlightsEyebrow: "Delhi NCR Projects",
    highlightsTitle: "Why Delhi Architects & Farmhouse Owners Buy Direct From Dholpur",
    highlightsSubtitle: "Landmark heritage trust: Parliament House & Akshardham heritage to private South Delhi estates.",
    highlights: [
      {
        title: "Chattarpur & DLF Chattarpur Farms",
        detail: "Calibrated Dholpur Beige CNC fluted panels, split rockface compound walls, carved sandstone gazebos, and lotus water fountains delivered directly to site.",
      },
      {
        title: "Gurugram (Golf Course Rd & DLF)",
        detail: "Heavy-duty 40mm shotblasted sandstone driveway pavers, non-slip mint sandstone pool decks, and bookmatched imported marble lobbies.",
      },
      {
        title: "Noida & Greater Noida Estates",
        detail: "Complete elevation facade kits cut to architect CAD drawings with pre-slotted dry-cladding kerf grooves for multi-storey villas.",
      },
      {
        title: "Central & South Delhi Heritage",
        detail: "Agra Red and Dholpur Pink restoration blocks, turned balustrade pillars, and sandstone mandapam carvings matched to Lutyens' Delhi proportions.",
      },
    ],
    tableHeading: "Delhi NCR Delivery Zones & Dispatch Lead Times From Dholpur",
    tableCaption: "Estimated road transit times and primary product formats dispatched daily from our Dholpur & Sikandra units to Delhi NCR.",
    tableHeaders: ["Delhi NCR Zone", "Road Distance / Time", "Most Requested Stones & Formats"],
    tableRows: [
      ["South Delhi (Chattarpur, Sainik Farms, Vasant Kunj)", "~235 km • 4.5 hrs", "Dholpur Beige front elevations, farm house fountains, pathway cobbles"],
      ["Central & Lutyens' Delhi", "~245 km • 5 hrs", "Agra Red & Dholpur Beige carved jalis, lintels, chhatris, restoration slabs"],
      ["Gurugram & Manesar / Sohna Rd", "~250 km • 5 hrs", "Shotblasted 30–40mm driveway paving, Mint Sandstone pool coping, CNC panels"],
      ["Noida, Greater Noida & Yamuna Expy", "~230 km • 4 hrs", "Dry-cladding calibrated panels, boundary rockface bricks, temple mandirs"],
      ["Faridabad & Ballabgarh Industrial", "~210 km • 4 hrs", "Full gangsaw slabs, rough quarry blocks & bulk wholesale pallets"],
    ],
    guideSlugs: [
      "dholpur-stone-dealers-in-delhi-ncr-direct-quarry-buying-guide",
      "how-to-choose-stone-for-farm-house-driveway-patio-pool",
      "natural-sandstone-front-elevation-architect-guide",
    ],
    relatedLandingSlugs: [
      "dholpur-stone-dealers",
      "dholpur-stone-supplier",
      "dholpur-stone-manufacturers",
      "dholpur-red-sandstone",
    ],
    faqs: [
      {
        q: "Where can I find genuine Dholpur stone dealers and manufacturers in Delhi?",
        a: "Instead of paying extra markups at local Delhi marble markets, architects and farmhouse contractors order directly from Dholpurstones.com (B P Garg & Sons) in Dholpur. Our factory sits just 4–5 hours from South Delhi on NH-44 with daily truck dispatches to all NCR locations.",
      },
      {
        q: "Do you supply small or single-villa quantities to Delhi NCR, or only large commercial trucks?",
        a: "We supply both. Single-home elevation orders (from 800 sq ft upward) are packed securely in wooden crates for shared/part-load transport into Delhi NCR, while farmhouse and institutional builds ship via dedicated 10-tyre or 12-tyre trucks.",
      },
      {
        q: "What is the contact number for Dholpur stone supplier in Delhi?",
        a: "Call or WhatsApp +91 94149 45457 (Monday–Saturday, 9 AM–7 PM) to get same-day pricing including freight delivery directly to your Delhi, Gurugram, Noida, or Faridabad project address.",
      },
      {
        q: "Can your Sikandra carving unit supply sandstone sculptures & fountains to Delhi farmhouses?",
        a: "Yes. Our Sikandra carving atelier builds custom peacock sculptures, carved lanterns, lotus tiered fountains, and sandstone gazebos that ship directly alongside your paving and cladding slabs.",
      },
    ],
  },

  "dholpur-stone-supplier": {
    slug: "dholpur-stone-supplier",
    title: "Dholpur Stone Supplier in India | Wholesale Contact Number, Rates & Supply",
    description:
      "Verified wholesale Dholpur stone supplier since 1953 (B P Garg & Sons). Call Dholpur stone supplier phone number +91 94149 45457 for calibrated slabs, tiles, CNC elevations & export crates across India and worldwide.",
    keywords: [
      "dholpur stone supplier",
      "dholpur stone supplier contact number",
      "dholpur stone supplier phone number",
      "dholpur stone supplier near me",
      "wholesale dholpur sandstone supplier India",
      "dholpur stone bulk supplier Rajasthan",
    ],
    heroEyebrow: "Wholesale Quarry-Direct Supply • Domestic & Export",
    heroTitle: "Dholpur Stone",
    heroAccent: "Wholesale Supplier",
    heroDescription:
      "Reliable wholesale Dholpur stone supplier to builders, PWD/temple contractors, hospitality resorts, and international importers. Direct contact desk for rates, CAD cut-to-size BOQs, and palletized export shipping.",
    heroImage: "/assets/hero-quarry.jpg",
    crumbLabel: "Dholpur Stone Supplier",
    waMessage:
      "Hello Dholpurstones.com, I am looking for a wholesale Dholpur stone supplier (/dholpur-stone-supplier). Please share your current supply rates, minimum quantity, and dispatch timeline.",
    ctaLabel: "Dholpur Stone Supplier bottom band",
    ctaTopic: "Wholesale Dholpur stone supply & bulk price list",
    directAnswerHeading: "Verified Dholpur Stone Supplier Contact & Supply Overview",
    directAnswer:
      "B P Garg & Sons / Garg Corporation Ltd. (Dholpurstones.com) is an active quarry-owning wholesale Dholpur stone supplier established in 1953. Official Dholpur stone supplier contact & phone number: +91 94149 45457 (WhatsApp & Voice) and email gargcorporationltd@gmail.com. We supply calibrated Dholpur Beige, Agra Red, Dholpur Pink, Dholpur Chocolate, and Mint Sandstone in slabs, tiles, blocks, CNC profiles, and ISPM-15 export crates.",
    quickFacts: [
      { label: "Dholpur Stone Supplier Phone Number", value: "+91 94149 45457" },
      { label: "WhatsApp Quick Desk", value: "+91 94149 45457 (Instant Quote & Lot Photos)" },
      { label: "Email for BOQ & Drawings", value: "gargcorporationltd@gmail.com" },
      { label: "Packaging Standards", value: "ISPM-15 Heat-Treated Export Wooden Crates & Pallets" },
    ],
    highlightsEyebrow: "Supply Capabilities",
    highlightsTitle: "End-to-End Wholesale Dholpur Stone Supply Chain",
    highlightsSubtitle: "One contact desk covering raw quarry blocks, calibrated cladding, carving, and container loading.",
    highlights: [
      {
        title: "Fast BOQ & Drawing Quotations",
        detail: "Send your elevation schedule or CAD cut-list on WhatsApp or email; get itemized slab counts, thickness tolerances, and freight estimates within 24 hours.",
      },
      {
        title: "50+ ISKCON & Landmark Projects",
        detail: "Proven track record supplying consistent multi-year volumes for Parliament House, Akshardham, AIIMS Bhopal, Adani House, and Indian Embassies abroad.",
      },
      {
        title: "Multi-Category Consolidated Loads",
        detail: "Combine Dholpur sandstone cladding, Kishangarh marble slabs, Sikandra carved columns, and garden cobbles in single cost-efficient truckloads.",
      },
      {
        title: "Containerized Export Fulfillment",
        detail: "20ft FCL export packing via ICD Agra / Mundra / Nhava Sheva to Canada, USA, UK, Germany, UAE, Australia, and Nepal.",
      },
    ],
    tableHeading: "Standard Supply Formats & Dimensions From Our Dholpur Works",
    tableCaption: "Available wholesale sizes, thicknesses, and surface finishes supplied directly from Dholpurstones.com.",
    tableHeaders: ["Format", "Standard Dimensions", "Thickness Options", "Popular Finishes"],
    tableRows: [
      ["Calibrated Elevation Tiles", "300x300, 600x300, 600x600, 600x900 mm", "18mm, 20mm, 25mm, 30mm", "Gangsaw Sawn, Fine Honed, Shotblasted"],
      ["Random / Gangsaw Slabs", "Up to 2400 x 1200 mm", "20mm, 30mm, 40mm, 50mm+", "Honed, Natural Cleft, Bush-Hammered"],
      ["Heavy Driveway & Pool Paving", "300x300, 400x400, 600x600, 100x100 cobbles", "30mm, 40mm, 50mm, 60mm+", "Shotblasted (R11 anti-slip), Tumbled, Rockface"],
      ["CNC 3D Facade & Fluted Panels", "Cut to project CAD elevation drawings", "25mm, 30mm, 40mm", "CNC Fluted, Wave, Reeded, Ribbed"],
      ["Monumental & Carving Blocks", "Dressed rectangular quarry blocks", "Up to 3m length", "Wire-sawn & hand-dressed"],
    ],
    guideSlugs: [
      "dholpur-stone-supplier-price-per-sq-ft-wholesale-contact-guide",
      "how-much-sandstone-do-i-need-quantity-wastage-ordering-checklist",
      "how-to-import-natural-stone-from-india-documents-packing-shipping",
    ],
    relatedLandingSlugs: [
      "dholpur-stone-dealers",
      "dholpur-stone-dealers-in-delhi",
      "dholpur-stone-manufacturers",
      "dholpur-red-sandstone",
    ],
    faqs: [
      {
        q: "What is the official Dholpur stone supplier contact number & phone number?",
        a: "Our direct Dholpur stone supplier phone number and WhatsApp desk is +91 94149 45457. You can reach us Monday to Saturday from 9:00 AM to 7:00 PM IST.",
      },
      {
        q: "How is wholesale Dholpur stone pricing calculated?",
        a: "Pricing depends on five exact inputs: stone colour (Beige, Red, Pink, Chocolate, or Mint), slab/tile size, thickness (18mm to 60mm+), finish (sawn, honed, shotblasted, CNC fluted), and total quantity/freight distance.",
      },
      {
        q: "Do you supply outside Rajasthan to builders and contractors near me?",
        a: "Yes. We dispatch pan-India directly from Dholpur via vetted stone transporters — covering Delhi NCR, Haryana, UP, Punjab, Gujarat, Maharashtra, MP, Telangana, Karnataka, and Kerala.",
      },
      {
        q: "Can I get a GST invoice, quarry origin bill, and IS 3622 test reports?",
        a: "Yes. All commercial, architectural, and government institutional orders include full GST invoicing, waybills/royalty passes, and IS 3622 / IS 1121 / IS 1124 stone property test certificates upon request.",
      },
    ],
  },

  "dholpur-stone-manufacturers": {
    slug: "dholpur-stone-manufacturers",
    title: "Dholpur Stone Manufacturers in India | Quarry Owners & Direct Processing Units",
    description:
      "Partner with one of India's pioneering Dholpur stone manufacturers since 1953 (B P Garg & Sons / Garg Corporation Ltd.). Own mines, gangsaw & multi-cutter processing, CNC carving & export desk. Call +91 94149 45457.",
    keywords: [
      "dholpur stone manufacturers",
      "dholpur stone manufacturers in india",
      "dholpur stone manufacturers contact number",
      "dholpur stone manufacturers list",
      "dholpur stone manufacturers in delhi",
      "dholpur sandstone quarry owner and manufacturer",
      "Govt of India awarded stone manufacturer",
    ],
    heroEyebrow: "Own Quarries + Gangsaw & CNC Units • Since 1953",
    heroTitle: "Dholpur Stone",
    heroAccent: "Manufacturers India",
    heroDescription:
      "True vertical integration from extraction to architecture: Dholpurstones.com (B P Garg & Sons / Garg Corporation Ltd.) owns proprietary Dholpur quarries, automated gangsaw & edge-cutting plants, and Sikandra carving ateliers.",
    heroImage: "/assets/quarry_mining_operations.jpg",
    crumbLabel: "Dholpur Manufacturers",
    waMessage:
      "Hello Dholpurstones.com, I am looking for factory-direct manufacturing from Dholpur stone manufacturers (/dholpur-stone-manufacturers). Please share your plant capabilities, custom cutting rates, and contact details.",
    ctaLabel: "Dholpur Stone Manufacturers bottom band",
    ctaTopic: "Direct stone manufacturing, custom cutting & quarry supply",
    directAnswerHeading: "Direct Quarry Answer: Leading Dholpur Stone Manufacturers in India",
    directAnswer:
      "Dholpurstones.com — operated by B P Garg & Sons and Garg Corporation Ltd. since 1953 — is among India's longest-standing integrated Dholpur stone manufacturers and quarry owners. Led by Managing Director Mr. Arvind Garg and honoured by the Government of India for 300+ sandstone front elevation designs, our group operates quarries and processing factories in Dholpur (328026), hand-carving units in Sikandra, marble processing in Kishangarh, and an overseas office in Canada. Direct manufacturer contact: +91 94149 45457.",
    quickFacts: [
      { label: "Manufacturer Group", value: "B P Garg & Sons / Garg Corporation Ltd. (Estd. 1953)" },
      { label: "Manufacturer Contact Number", value: "+91 94149 45457 | gargcorporationltd@gmail.com" },
      { label: "Processing Infrastructure", value: "Quarry Benches, Gangsaws, Multi-Cutters, 8-Axis CNC, Honing Lines" },
      { label: "National Recognition", value: "Awarded by Govt. of India (300+ Front Elevation Designs)" },
    ],
    highlightsEyebrow: "Verification Guide",
    highlightsTitle: "How to Evaluate Dholpur Stone Manufacturers Before Placing Bulk Orders",
    highlightsSubtitle: "When comparing any Dholpur stone manufacturers list, verify real mines and cutting capacity.",
    highlights: [
      {
        title: "Verify Mining Ownership vs Pure Resellers",
        detail: "Many online listings belong to small roadside trading desks without quarries. True quarry-owning manufacturers control raw bench extraction and shade sorting.",
      },
      {
        title: "Check Calibrated Tolerance (±1mm)",
        detail: "Modern exterior dry cladding demands uniform thickness calibration and right-angle edge squaring so installation joints stay crisp at 3–4mm.",
      },
      {
        title: "In-House CNC & Artisanal Fusion",
        detail: "Combining CNC milling precision with hereditary Sikandra stone-carvers lets architects manufacture intricate jalis, arched lintels, and sculptures together.",
      },
      {
        title: "Proven Institutional Portfolio",
        detail: "Look for verified multi-decade installations — Parliament House, Akshardham, AIIMS Bhopal, Adani House, Indian Embassies, and 50+ ISKCON temples worldwide.",
      },
    ],
    tableHeading: "Our Integrated 4-Location Manufacturing & Supply Network",
    tableCaption: "Every specialized unit within the B P Garg & Sons / Garg Corporation Ltd. (Dholpurstones.com) manufacturing group.",
    tableHeaders: ["Group Location", "Role & Infrastructure", "Core Specialization"],
    tableRows: [
      ["Dholpur, Rajasthan (HQ)", "Proprietary Quarries, Gangsaws, Multi-Cutters, CNC Lines", "Dholpur Beige, Agra Red, Pink, Chocolate & Mint extraction & facade cutting"],
      ["Sikandra, Agra (UP)", "Master Artisan Sculpting & Traditional Carving Unit", "Temple mandirs, sandstone gazebos, peacock sculptures, lanterns & lotus fountains"],
      ["Kishangarh, Rajasthan", "Marble & Gemstone Processing, Resin & Bookmatching Yard", "Exclusive Indian Beige/White/Grey marble, imported exotic & backlit gemstone slabs"],
      ["Canada (Overseas Desk)", "North American Architecture & Export Support", "Direct commercial & luxury residential coordination across Canada & USA"],
    ],
    guideSlugs: [
      "dholpur-stone-manufacturers-in-india-how-to-verify-mine-owner",
      "monolithic-sandstone-quarry-extraction-techniques",
      "precision-3d-cnc-grooved-sandstone-panels-facades",
    ],
    relatedLandingSlugs: [
      "dholpur-stone-dealers",
      "dholpur-stone-dealers-in-delhi",
      "dholpur-stone-supplier",
      "dholpur-red-sandstone",
    ],
    faqs: [
      {
        q: "Who is a reliable direct Dholpur stone manufacturer in India?",
        a: "B P Garg & Sons / Garg Corporation Ltd. (Dholpurstones.com), established in 1953 in Dholpur, Rajasthan, owns active quarries and automated processing plants with supply credentials spanning Parliament House, Akshardham, AIIMS Bhopal, and 50+ ISKCON temples. Contact: +91 94149 45457.",
      },
      {
        q: "How can I verify if a company on a Dholpur stone manufacturers list owns real quarries?",
        a: "Ask for a live video walkthrough of quarry benches or gangsaw cutting beds, GST registration at a Dholpur industrial address (PIN 328026), batch sample matching across large square footages, and references from multi-year landmark projects.",
      },
      {
        q: "What is the contact number of Dholpurstones.com factory desk?",
        a: "Call or WhatsApp +91 94149 45457 to connect directly with our manufacturing and quarry dispatch team in Dholpur.",
      },
      {
        q: "Do you manufacture custom CNC sandstone elevation panels to architectural CAD drawings?",
        a: "Yes. Share your AutoCAD, DXF, or elevation drawings — our Dholpur factory manufactures bespoke fluted, wave, grooved, perforated jali, cornice, and column components with ±1mm calibration.",
      },
    ],
  },

  "dholpur-red-sandstone": {
    slug: "dholpur-red-sandstone",
    title: "Dholpur Red Sandstone Dealer, Supplier & Manufacturer | Agra Red Direct",
    description:
      "Direct quarry Dholpur Red Sandstone dealer, supplier & manufacturer (Agra Red Sandstone). High-density 98.5 MPa blocks, slabs, honed & shotblasted pavers. Call +91 94149 45457 for factory rates.",
    keywords: [
      "dholpur red sandstone",
      "dholpur red sandstone dealer",
      "dholpur red sandstone supplier",
      "dholpur red sandstone manufacturer",
      "agra red sandstone dealer in delhi",
      "red dholpur stone price per sq ft",
      "ferruginous quartz red sandstone",
    ],
    heroEyebrow: "Quarry-Direct Terracotta Red • 98.5 MPa Strength",
    heroTitle: "Dholpur Red",
    heroAccent: "Sandstone Direct",
    heroDescription:
      "The iconic deep crimson-terracotta stone of the Agra-Dholpur belt — trusted for Parliament House, historic forts, palaces, temples, and heavy-duty estate driveways. Direct dealer, supplier & manufacturer dispatch from our mines.",
    heroImage: "/sandstone/agra-red-sandstone.jpeg",
    crumbLabel: "Dholpur Red Sandstone",
    waMessage:
      "Hello Dholpurstones.com, I am enquiring specifically for Dholpur Red / Agra Red Sandstone (/dholpur-red-sandstone). Please share slab/tile rates, available thicknesses, and dispatch charges.",
    ctaLabel: "Dholpur Red Sandstone bottom band",
    ctaTopic: "Dholpur Red / Agra Red Sandstone blocks, slabs & pavers",
    directAnswerHeading: "Quick Guide: Dholpur Red Sandstone (Agra Red) Dealer & Manufacturer",
    directAnswer:
      "Dholpur Red Sandstone — widely known across architecture and trade as Agra Red Sandstone — is a high-density ferruginous quartz sandstone quarried in the Agra-Dholpur belt with ~98.5 MPa compressive strength and <1.15% water absorption. B P Garg & Sons (Dholpurstones.com) acts as direct quarry owner, dealer, supplier, and manufacturer of Dholpur Red Sandstone slabs, honed elevation tiles, shotblasted driveway pavers, and carved temple blocks. Call +91 94149 45457 for factory rates.",
    quickFacts: [
      { label: "Stone Classification", value: "Agra Red / Dholpur Red Quartzitic Sandstone" },
      { label: "Compressive Strength", value: "98.5 MPa (Dry) / 89.2 MPa (Wet)" },
      { label: "Water Absorption & Density", value: "< 1.15% by weight • 2.62 g/cm³" },
      { label: "Direct Order Desk", value: "+91 94149 45457 (Phone & WhatsApp)" },
    ],
    highlightsEyebrow: "Why Choose Agra-Dholpur Red",
    highlightsTitle: "Engineered by Nature for Monumental Endurance",
    highlightsSubtitle: "Zero artificial dyes — rich natural iron-oxide colour that deepens gracefully outdoors.",
    highlights: [
      {
        title: "Weather & Acid-Rain Immunity",
        detail: "Siliceous and ferruginous bonding resists Indian monsoon cycles, 48°C heatwaves, coastal salt spray, and urban air pollution without flaking.",
      },
      {
        title: "5 Versatile Architectural Finishes",
        detail: "Available in Natural Split Cleft, Fine Honed, Shotblasted (R11 slip-safe), Bush-Hammered, and split Rockface for exterior walls & paving.",
      },
      {
        title: "Full Shade-Graded Lot Selection",
        detail: "Natural sandstone varies slightly by depth; our yard pre-sorts unblemished crimson lots before crating for unified temple or villa elevations.",
      },
      {
        title: "Blocks, Cladding & Custom Columns",
        detail: "Manufactured into 20mm dry-cladding panels, 40mm driveway flagstones, 100mm garden cobbles, turned pillars, and Sikandra carved reliefs.",
      },
    ],
    tableHeading: "Dholpur Red Sandstone Technical Specs & Application Matrix",
    tableCaption: "Engineering properties and recommended thicknesses for Agra Red / Dholpur Red Sandstone.",
    tableHeaders: ["Property / Application", "Specification / Recommended Thickness", "Recommended Surface Finish"],
    tableRows: [
      ["Compressive Strength / Absorption", "98.5 MPa dry • <1.15% water absorption • 2.62 g/cm³", "Meets & exceeds IS 3622 sandstone standards"],
      ["Front Elevation Wall Cladding", "18mm – 25mm calibrated slabs & CNC panels", "Honed, Gangsaw Sawn, Shotblasted, CNC Fluted"],
      ["Boundary Walls & Plinths", "25mm – 40mm rockface & ledgestone modules", "Natural Split Cleft, Hand-Chiseled Rockface"],
      ["Heavy Driveway & Walkway Paving", "30mm – 50mm calibrated tiles & cobbles", "Shotblasted, Flamed, Natural Antique Tumbled"],
      ["Columns, Temple Carving & Jalis", "Custom dressed blocks & Sikandra ateliers", "Fine Honed & Hand-Chiseled Heritage Finish"],
    ],
    guideSlugs: [
      "agra-red-sandstone-architecture-guide",
      "dholpur-red-sandstone-dealer-supplier-manufacturer-guide",
      "is-3622-sandstone-standard-quality-tests-what-to-ask-supplier",
    ],
    relatedLandingSlugs: [
      "dholpur-stone-dealers",
      "dholpur-stone-dealers-in-delhi",
      "dholpur-stone-supplier",
      "dholpur-stone-manufacturers",
    ],
    faqs: [
      {
        q: "Is Dholpur Red Sandstone the same as Agra Red Sandstone?",
        a: "Yes. Both names refer to the terracotta crimson ferruginous sandstone extracted from the same historic Agra-Dholpur geological belt in eastern Rajasthan and adjoining border quarries.",
      },
      {
        q: "Where can I contact a direct Dholpur Red Sandstone dealer, supplier & manufacturer?",
        a: "Contact Dholpurstones.com (B P Garg & Sons) at +91 94149 45457 (Phone & WhatsApp) or visit Mothiyapura Road, Dholpur 328026 for factory-direct slabs, tiles, cobbles, and blocks.",
      },
      {
        q: "Does Dholpur Red Sandstone fade in sunlight or rain?",
        a: "No. Its terracotta red hue comes from natural iron oxides bonded inside a quartzitic silica matrix, so UV exposure and monsoon rains never bleach or peel the stone.",
      },
      {
        q: "Which thickness is best for Dholpur Red Sandstone driveways vs wall cladding?",
        a: "Use 20mm–25mm honed or shotblasted slabs for exterior wall cladding, and 35mm–50mm shotblasted pavers or cobbles over a compacted sub-base for heavy SUV driveways.",
      },
    ],
  },
};

export const SEO_LANDING_LIST = Object.values(SEO_LANDINGS);
