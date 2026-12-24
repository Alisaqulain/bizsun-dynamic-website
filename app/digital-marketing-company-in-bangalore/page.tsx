import LocalSeoLandingPage, { localSeoMetadata } from "@/app/components/seo/LocalSeoLandingPage";

const SLUG = "digital-marketing-company-in-bangalore";

export const metadata = localSeoMetadata(SLUG);

export default function Page() {
  return <LocalSeoLandingPage slug={SLUG} />;
}
