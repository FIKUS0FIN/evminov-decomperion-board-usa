import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { IS_CANADA } from "@/lib/region-config";
import { PatientPortalDashboard } from "@/components/sections/PatientPortalDashboard";

export const metadata: Metadata = buildPageMetadata({
  path: "/portal/",
  lang: "en",
  title: IS_CANADA
    ? "Customer & Patient Portal — Orders, Timer, CRA/Extended Health & Warranty"
    : "Customer & Patient Portal — Orders, Timer, HSA/FSA & Warranty",
  description: IS_CANADA
    ? "Access the Evminov Canada Customer & Patient Portal: live order tracking, link EV-... order references, session timer, CAD Extended Health / CRA Line 33099 receipt kit, and 1-year warranty."
    : "Access the Evminov Spine Systems Customer & Patient Portal: live order tracking, link EV-... order references, session timer, printable HSA/FSA LMN kit, and 1-year warranty.",
  noIndex: true,
});

export default function PatientPortalPage() {
  return <PatientPortalDashboard lang="en" />;
}
