import "@/app/globals.css";
import type { Metadata } from "next";
import { inter, jakarta, onest } from "@/lib/fonts";
import { HsaSavingsProvider } from "@/context/HsaSavingsContext";
import { DEFAULT_SITE_LOCALE } from "@/lib/region-config";
import { SITE_CONFIG } from "@/lib/site-config";
import { LOCALE_META } from "@/i18n/types";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalOrigin),
  robots: { index: false, follow: true },
};

export default function EmbedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const htmlLang = LOCALE_META[DEFAULT_SITE_LOCALE].code;
  return (
    <html
      lang={htmlLang}
      className={`${inter.variable} ${jakarta.variable} ${onest.variable}`}
    >
      <body className="bg-slate-50 font-sans text-slate-900 antialiased">
        <HsaSavingsProvider>{children}</HsaSavingsProvider>
      </body>
    </html>
  );
}
