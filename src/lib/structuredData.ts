import { profiles, siteUrl } from "@/content/site";
import type { Content, Locale } from "@/content/types";

const schools: Record<Locale, { university: string; secondary: string }> = {
  hu: {
    university: "Eötvös Loránd Tudományegyetem",
    secondary: "BMSZC Trefort Ágoston Szakgimnázium",
  },
  en: {
    university: "Eötvös Loránd University",
    secondary: "BMSZC Trefort Ágoston",
  },
};

/**
 * Tells search engines who the page is about (schema.org).
 * Only repeats what the page itself says. The portrait is left out on purpose.
 */
export const structuredData = (
  locale: Locale,
  { meta, name, work }: Content,
  otherName: string,
) => {
  const pageUrl = `${siteUrl}/${locale}`;
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const [currentJob] = work.jobs;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name,
        alternateName: [otherName, "czimbercsik.com"],
      },
      {
        "@type": "ProfilePage",
        "@id": pageUrl,
        url: pageUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name,
        alternateName: otherName,
        url: `${siteUrl}/`,
        jobTitle: currentJob.role,
        worksFor: { "@type": "Organization", name: currentJob.company },
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: schools[locale].university,
        },
        alumniOf: { "@type": "HighSchool", name: schools[locale].secondary },
        sameAs: profiles.map(({ href }) => href),
      },
    ],
  };
};
