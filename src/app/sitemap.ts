import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { locales } from "@/content/types";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // The same set as the hreflang links in the page head.
  const languages = {
    ...Object.fromEntries(
      locales.map((locale) => [locale, `${siteUrl}/${locale}`]),
    ),
    "x-default": `${siteUrl}/en`,
  };
  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    alternates: { languages },
  }));
}
