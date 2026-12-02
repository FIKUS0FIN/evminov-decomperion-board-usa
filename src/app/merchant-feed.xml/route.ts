import { buildMerchantFeedXml } from "@/lib/merchant-feed";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";

export const dynamic = "force-static";

export async function GET(): Promise<Response> {
  const xml = buildMerchantFeedXml(DEFAULT_SITE_LOCALE);
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
