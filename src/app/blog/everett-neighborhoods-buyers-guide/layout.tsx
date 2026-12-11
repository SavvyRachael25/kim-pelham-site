import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "How to Check Flood Risk When Buying in Everett | Kim Pelham",
  description: "Buying in Everett? Check flood maps, drainage, seller records, and insurance for the exact address before deciding what you’re comfortable with.",
  openGraph: {
    title: "Buying in Everett? Here's how I'd check flood risk",
    description: "Buying in Everett? Check flood maps, drainage, seller records, and insurance for the exact address before deciding what you’re comfortable with.",
    images: ['/images/property-01-everett-home-exterior.jpg'],
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/everett-neighborhoods-buyers-guide' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>

      {children}
    </>
  );
}
