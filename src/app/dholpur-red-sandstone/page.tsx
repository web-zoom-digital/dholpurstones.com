import IntentLandingPage, { buildLandingMetadata } from "@/components/seo/IntentLandingPage";

const SLUG = "dholpur-red-sandstone";

export const metadata = buildLandingMetadata(SLUG);

export default function DholpurRedSandstonePage() {
  return <IntentLandingPage slug={SLUG} />;
}
