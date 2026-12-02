import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { HomePageContent } from "@/components/sections/HomePageContent";

export default function HomePage() {
  return <HomePageContent lang={DEFAULT_SITE_LOCALE} />;
}
