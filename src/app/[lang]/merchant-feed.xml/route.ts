import { Locale } from "@/i18n/types";
import { buildMerchantFeedXml } from "@/lib/merchant-feed";
import { ACTIVE_NON_DEFAULT_LOCALES } from "@/lib/region-config";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ACTIVE_NON_DEFAULT_LOCALES.map((lang: Locale) => ({ lang }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ lang: string }> }
): Promise<Response> {
  const { lang } = await params;
  const xml = buildMerchantFeedXml(lang as Locale);
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
