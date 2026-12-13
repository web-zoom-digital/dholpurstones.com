import IntentLandingPage, { buildLandingMetadata } from "@/components/seo/IntentLandingPage";

const SLUG = "dholpur-stone-manufacturers";

export const metadata = buildLandingMetadata(SLUG);

export default function DholpurStoneManufacturersPage() {
  return <IntentLandingPage slug={SLUG} />;
}
