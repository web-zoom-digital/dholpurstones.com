import IntentLandingPage, { buildLandingMetadata } from "@/components/seo/IntentLandingPage";

const SLUG = "dholpur-stone-supplier";

export const metadata = buildLandingMetadata(SLUG);

export default function DholpurStoneSupplierPage() {
  return <IntentLandingPage slug={SLUG} />;
}
