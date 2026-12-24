import LocalSeoLandingPage, { localSeoMetadata } from "@/app/components/seo/LocalSeoLandingPage";

const SLUG = "creative-agency-in-electronic-city";

export const metadata = localSeoMetadata(SLUG);

export default function Page() {
  return <LocalSeoLandingPage slug={SLUG} />;
}
