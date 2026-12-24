import LocalSeoLandingPage, { localSeoMetadata } from "@/app/components/seo/LocalSeoLandingPage";

const SLUG = "software-company-in-bangalore";

export const metadata = localSeoMetadata(SLUG);

export default function Page() {
  return <LocalSeoLandingPage slug={SLUG} />;
}
