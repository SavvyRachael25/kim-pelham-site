import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Living in Snohomish, WA | Real Estate Guide | Kim Pelham',
  description: "What to check when comparing homes in Snohomish, Washington: local routes, property details and official address records.",
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/neighborhoods/snohomish',
  },
  openGraph: {
    title: 'Living in Snohomish, WA | Kim Pelham Real Estate',
    description: "What to check when comparing homes in Snohomish, Washington: local routes, property details and official address records.",
    url: 'https://thepelhamgroupnw.com/neighborhoods/snohomish',
  },
};

export default function SnohomishLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Place",
            "name": "Snohomish, WA",
            "description": "What to check when comparing homes in Snohomish, Washington: local routes, property details and official address records.",
            "containedInPlace": { "@type": "State", "name": "Washington" },
            "geo": { "@type": "GeoCoordinates", "latitude": 47.9126, "longitude": -122.0984 },
            "url": "https://thepelhamgroupnw.com/neighborhoods/snohomish"
          })
        }}
      />
      {children}
    </>
  );
}
