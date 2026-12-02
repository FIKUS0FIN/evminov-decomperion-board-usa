import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllStateSlugs, getStateBySlug } from "@/data/us-states";
import {
  getGlobalDestinationBySlug,
  GLOBAL_TIER1_DESTINATIONS,
} from "@/data/global-shipping";
import { CA_PROVINCES, getCaProvinceBySlug } from "@/data/ca-provinces";
import { EU_COUNTRIES, getEuCountryBySlug } from "@/data/eu-countries";
import { getUaCityBySlug, UA_CITIES } from "@/data/ua-cities";
import { DEFAULT_SITE_LOCALE, IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { StateShippingView } from "@/components/pages/StateShippingView";

export const dynamicParams = false;

export function generateStaticParams() {
  if (IS_UKRAINE) {
    return UA_CITIES.map((c) => ({ state: c.slug }));
  }
  if (IS_EUROPE) {
    return EU_COUNTRIES.map((c) => ({ state: c.slug }));
  }
  if (IS_CANADA) {
    return CA_PROVINCES.map((p) => ({ state: p.slug }));
  }
  return [
    ...getAllStateSlugs().map((state) => ({ state })),
    ...GLOBAL_TIER1_DESTINATIONS.map((dest) => ({ state: dest.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state: slug } = await params;
  const location = IS_UKRAINE
    ? getUaCityBySlug(slug)
    : IS_EUROPE
    ? getEuCountryBySlug(slug)
    : IS_CANADA
    ? getCaProvinceBySlug(slug)
    : getStateBySlug(slug) || getGlobalDestinationBySlug(slug);
  if (!location) return {};

  const isGlobalAir = location.region === "Global Air Courier";

  const title = IS_UKRAINE
    ? `Профілактор Євмінова: доставка у ${location.name} (₴ UAH)`
    : IS_EUROPE
    ? `Evminov Spine Board Delivery in ${location.name} (EUR • 0% EU Duty)`
    : IS_CANADA
    ? `Evminov Spine Board Delivery in ${location.name}, Canada (CAD)`
    : isGlobalAir
    ? `Evminov Spine Board Shipping to ${location.name} (USD • Air Courier)`
    : `Evminov Spine Board Delivery in ${location.name} (${location.expressDays})`;

  const description = IS_UKRAINE
    ? `Офіційна доставка цільного (від 9 550 ₴) та розбірного Профілактора Євмінова у ${location.majorCities.join(", ")} (${location.expressDays}, ${location.carrier}). Петля Гліссона у подарунок і гарантія 1 рік.`
    : IS_EUROPE
    ? `Direct EUR workshop delivery to ${location.majorCities.join(", ")} and across ${location.name} in ${location.expressDays} via ${location.carrier}. 0% EU customs duty (HS 9506.91), €0 extra shipping & 60-day trial.`
    : IS_CANADA
    ? `Insured Evminov Board delivery in CAD to ${location.majorCities.join(", ")} and all of ${location.name}, Canada via ${location.carrier}. Itemized receipt for Canadian Extended Health Benefits / HSA.`
    : isGlobalAir
    ? `Tracked air-courier Evminov Spine Board delivery to ${location.majorCities.join(", ")} and across ${location.name} (${location.expressDays}) via ${location.carrier}. Free Glisson Loop & 1-Yr warranty.`
    : `Fast insured Evminov board delivery to ${location.majorCities.join(", ")} and all of ${location.name} in ${location.expressDays} via ${location.carrier}. 16" stud kit & HSA/FSA receipt.`;

  return buildPageMetadata({
    path: `/shipping/${location.slug}/`,
    lang: DEFAULT_SITE_LOCALE,
    title,
    description,
    availableLocales: [DEFAULT_SITE_LOCALE],
  });
}

export default async function StateShippingPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state: slug } = await params;
  const location = IS_UKRAINE
    ? getUaCityBySlug(slug)
    : IS_EUROPE
    ? getEuCountryBySlug(slug)
    : IS_CANADA
    ? getCaProvinceBySlug(slug)
    : getStateBySlug(slug) || getGlobalDestinationBySlug(slug);
  if (!location) notFound();
  return <StateShippingView state={location} />;
}
