import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Living in Lake Stevens, WA | Real Estate Guide | Kim Pelham',
  description: "What to check when comparing homes in Lake Stevens, Washington: local routes, property details and official address records.",
  openGraph: {
    title: 'Living in Lake Stevens, WA | Kim Pelham Real Estate',
    description: "What to check when comparing homes in Lake Stevens, Washington: local routes, property details and official address records.",
    url: 'https://thepelhamgroupnw.com/neighborhoods/lake-stevens',
  },
};

export default function LakeStevensLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Place",
            "name": "Lake Stevens, WA",
            "description": "What to check when comparing homes in Lake Stevens, Washington: local routes, property details and official address records.",
            "containedInPlace": { "@type": "State", "name": "Washington" },
            "geo": { "@type": "GeoCoordinates", "latitude": 48.0134, "longitude": -122.0643 },
            "url": "https://thepelhamgroupnw.com/neighborhoods/lake-stevens"
          })
        }}
      />
      {children}
    </>
  );
}
