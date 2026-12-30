import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/content";
import { siteUrl } from "@/content/site";
import { locales } from "@/content/types";
import { fontVariables } from "@/lib/fonts";
import "@/styles/global.css";

export const dynamicParams = false;

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#05080f" };

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { meta, name } = getContent(lang);
  const image = { url: `/og-${lang}.png`, width: 1200, height: 630, alt: name };

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name, url: siteUrl }],
    // Pages may be listed, but none of their pictures, the portrait above all.
    robots: {
      index: true,
      follow: true,
      noimageindex: true,
      "max-image-preview": "none",
    },
    alternates: {
      canonical: `/${lang}`,
      languages: { hu: "/hu", en: "/en", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      siteName: "czimbercsik.com",
      locale: meta.ogLocale,
      alternateLocale: locales
        .filter((locale) => locale !== lang)
        .map((locale) => getContent(locale).meta.ogLocale),
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={fontVariables} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
