import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "What Sale-to-List Ratio Means for Sellers | Kim Pelham",
  description: "Learn what a sale-to-list ratio measures, why price changes matter, and what to look at before comparing agents or deciding on a list price.",
  openGraph: {
    title: "What your sale-to-list ratio can tell you, and what it can’t",
    description: "Learn what a sale-to-list ratio measures, why price changes matter, and what to look at before comparing agents or deciding on a list price.",
    images: ['/images/property-01-everett-home-exterior.jpg'],
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/sale-to-list-ratio' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>

      {children}
    </>
  );
}
