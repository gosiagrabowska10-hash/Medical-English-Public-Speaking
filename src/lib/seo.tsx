import type { Metadata } from "next";
import { site } from "@/lib/site";

// The root `app/opengraph-image.tsx` route. A page-level `openGraph` object replaces the inherited one
// (metadata is merged shallowly), so the shared image must be listed here explicitly.
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
};

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: "en_GB",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is generated from trusted static config only.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  description: site.description,
};

export const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: site.program.name,
  description:
    "A ten-week online programme in medical public speaking and professional English communication for non-native English-speaking doctors and medical professionals: 12 modules, 30 lessons, 6 practical workshops, AI-assisted speaking practice and human-reviewed final assessment.",
  provider: { "@type": "EducationalOrganization", name: site.name, url: site.url },
  inLanguage: "en",
  educationalCredentialAwarded: "Certificate of Completion (issued by the Academy)",
  // courseWorkload is study effort (e.g. "PT40H"), not calendar length. Add it once the effort is approved.
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "online",
  },
  offers: {
    "@type": "Offer",
    price: site.program.priceAmount,
    priceCurrency: site.program.priceCurrency,
    category: "Paid",
    url: `${site.url}/pricing`,
  },
};
