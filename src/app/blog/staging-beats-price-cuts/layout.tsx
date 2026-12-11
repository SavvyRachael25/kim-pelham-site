import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Home Staging or a Price Cut? How to Decide | Kim Pelham",
  description: "Before you cut the price or spend on staging, look at comparable homes, photos, showing activity and what buyers actually say.",
  openGraph: {
    title: "Should I change the price or improve how the house shows?",
    description: "Before you cut the price or spend on staging, look at comparable homes, photos, showing activity and what buyers actually say.",
    images: ['/images/hero-02-warm-kitchen.jpg'],
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/staging-beats-price-cuts' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>

      {children}
    </>
  );
}
