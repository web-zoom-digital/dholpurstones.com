import IntentLandingPage, { buildLandingMetadata } from "@/components/seo/IntentLandingPage";

const SLUG = "dholpur-stone-dealers";

export const metadata = buildLandingMetadata(SLUG);

export default function DholpurStoneDealersPage() {
  return <IntentLandingPage slug={SLUG} />;
}
