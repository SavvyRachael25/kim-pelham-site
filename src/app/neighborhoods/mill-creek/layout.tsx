import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Living in Mill Creek, WA | Real Estate Guide | Kim Pelham',
  description: "What to check when comparing homes in Mill Creek, Washington: local routes, property details and official address records.",
  openGraph: {
    title: 'Living in Mill Creek, WA | Kim Pelham Real Estate',
    description: "What to check when comparing homes in Mill Creek, Washington: local routes, property details and official address records.",
    url: 'https://thepelhamgroupnw.com/neighborhoods/mill-creek',
  },
};

export default function MillCreekLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Place",
            "name": "Mill Creek, WA",
            "description": "What to check when comparing homes in Mill Creek, Washington: local routes, property details and official address records.",
            "containedInPlace": { "@type": "State", "name": "Washington" },
            "geo": { "@type": "GeoCoordinates", "latitude": 47.8601, "longitude": -122.2043 },
            "url": "https://thepelhamgroupnw.com/neighborhoods/mill-creek"
          })
        }}
      />
      {children}
    </>
  );
}
