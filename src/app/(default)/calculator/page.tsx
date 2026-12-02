import type { Metadata } from "next";
import { DEFAULT_SITE_LOCALE, IS_UKRAINE } from "@/lib/region-config";
import { buildPageMetadata } from "@/lib/page-metadata";
import { CalculatorPageView } from "@/components/pages/HubViews";

export const metadata: Metadata = buildPageMetadata({
  path: "/calculator/",
  lang: DEFAULT_SITE_LOCALE,
  title: IS_UKRAINE
    ? "Калькулятор кута нахилу та підбору Профілактора Євмінова"
    : "Biomechanical Spine Angle & Board Sizing Calculator",
  description: IS_UKRAINE
    ? "Розрахуйте точну силу осьової тяги, безпечний стартовий кут (8°–35°) та оптимальну модель і ширину дошки під вашу вагу, зріст і мету."
    : "Calculate your exact axial traction force, recommended starting angle (8°–35°), and optimal Evminov board size based on weight, height, and goal.",
});

export default function CalculatorPage() {
  return <CalculatorPageView lang={DEFAULT_SITE_LOCALE} />;
}
