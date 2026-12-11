import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Living in Bothell, WA | Real Estate Guide | Kim Pelham',
  description: "What to check when comparing homes in Bothell, Washington: local routes, property details and official address records.",
  openGraph: {
    title: 'Living in Bothell, WA | Kim Pelham Real Estate',
    description: "What to check when comparing homes in Bothell, Washington: local routes, property details and official address records.",
    url: 'https://thepelhamgroupnw.com/neighborhoods/bothell',
  },
};

export default function BothellLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Place",
            "name": "Bothell, WA",
            "description": "What to check when comparing homes in Bothell, Washington: local routes, property details and official address records.",
            "containedInPlace": { "@type": "State", "name": "Washington" },
            "geo": { "@type": "GeoCoordinates", "latitude": 47.7601, "longitude": -122.2054 },
            "url": "https://thepelhamgroupnw.com/neighborhoods/bothell"
          })
        }}
      />
      {children}
    </>
  );
}
