import HomePage from "./components/home/HomePage";
import { createPageMetadata } from "@/lib/metadata";
import { localKeywords } from "@/lib/business";

export const metadata = createPageMetadata({
  title: "Top IT Company in Bangalore & Electronic City | Digital Marketing | Bizsun Creative",
  description:
    "Bizsun Creative — top IT company & creative digital marketing agency in Bangalore, near Electronic City. Software, website & app development, SEO, ads & branding. Free consultation.",
  path: "/",
  keywords: [...localKeywords],
  absoluteTitle: true,
});

export default function Home() {
  return <HomePage />;
}
