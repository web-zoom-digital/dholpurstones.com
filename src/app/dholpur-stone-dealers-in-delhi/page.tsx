import IntentLandingPage, { buildLandingMetadata } from "@/components/seo/IntentLandingPage";

const SLUG = "dholpur-stone-dealers-in-delhi";

export const metadata = buildLandingMetadata(SLUG);

export default function DholpurStoneDealersDelhiPage() {
  return <IntentLandingPage slug={SLUG} />;
}
