import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Living in Marysville, WA | Real Estate Guide | Kim Pelham',
  description: "What to check when comparing homes in Marysville, Washington: local routes, property details and official address records.",
  openGraph: {
    title: 'Living in Marysville, WA | Kim Pelham Real Estate',
    description: "What to check when comparing homes in Marysville, Washington: local routes, property details and official address records.",
    url: 'https://thepelhamgroupnw.com/neighborhoods/marysville',
  },
};

export default function MarysvilleLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Place",
            "name": "Marysville, WA",
            "description": "What to check when comparing homes in Marysville, Washington: local routes, property details and official address records.",
            "containedInPlace": { "@type": "State", "name": "Washington" },
            "geo": { "@type": "GeoCoordinates", "latitude": 48.0512, "longitude": -122.1771 },
            "url": "https://thepelhamgroupnw.com/neighborhoods/marysville"
          })
        }}
      />
      {children}
    </>
  );
}
