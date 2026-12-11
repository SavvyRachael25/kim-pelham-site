import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Living in Everett, WA | Real Estate Guide | Kim Pelham',
  description: "What to check when comparing homes in Everett, Washington: local routes, property details and official address records.",
  openGraph: {
    title: 'Living in Everett, WA | Kim Pelham Real Estate',
    description: "What to check when comparing homes in Everett, Washington: local routes, property details and official address records.",
    url: 'https://thepelhamgroupnw.com/neighborhoods/everett',
  },
};

export default function EverettLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Place",
            "name": "Everett, WA",
            "description": "What to check when comparing homes in Everett, Washington: local routes, property details and official address records.",
            "containedInPlace": { "@type": "State", "name": "Washington" },
            "geo": { "@type": "GeoCoordinates", "latitude": 47.9790, "longitude": -122.2021 },
            "url": "https://thepelhamgroupnw.com/neighborhoods/everett"
          })
        }}
      />
      {children}
    </>
  );
}
