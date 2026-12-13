/**
 * Central site config. Set NEXT_PUBLIC_SITE_URL in the hosting environment to
 * switch the canonical domain everywhere (metadata, sitemap, schema, IndexNow).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.dholpurstones.com").replace(/\/$/, "");
export const SITE_NAME = "Dholpurstones.com";
export const LEGAL_NAME = "B P Garg & Sons (Garg Corporation Ltd.)";
export const FOUNDING_YEAR = 1953;

export const absoluteUrl = (path = "") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Business keywords reused in metadata so every page speaks the same language. */
export const CORE_KEYWORDS = [
  "Dholpur stone",
  "Dholpur stones",
  "Dholpur sandstone",
  "Dholpur stone dealers",
  "Dholpur stone dealers in delhi",
  "Dholpur stone dealers near me",
  "Dholpur stone dealers contact number",
  "Dholpur stone supplier",
  "Dholpur stone supplier in delhi",
  "Dholpur stone supplier contact number",
  "Dholpur stone supplier phone number",
  "Dholpur stone manufacturers",
  "Dholpur stone manufacturers in delhi",
  "Dholpur stone manufacturers in india",
  "Dholpur stone manufacturers list",
  "Dholpur stone manufacturers contact number",
  "Dholpur red sandstone",
  "Dholpur red sandstone dealer",
  "Dholpur red sandstone supplier",
  "Dholpur red sandstone manufacturer",
  "Dholpur sandstone manufacturer",
  "Dholpur sandstone quarry owner",
  "Dholpur beige sandstone",
  "Dholpur pink sandstone",
  "Dholpur chocolate sandstone",
  "Agra red sandstone",
  "sandstone exporter India",
  "front elevation sandstone designs",
  "farm house stone work",
  "garden landscaping stone",
  "hand carved stone sculptures",
  "marble supplier Rajasthan",
  "semi precious stone slabs",
  "natural stone manufacturer",
  "Dholpurstones",
  "Dholpurestones",
];
