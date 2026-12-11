import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Buying a Mukilteo Split-Entry for Shared Living | Kim Pelham",
  description: "Take a look at a remodeled Mukilteo split-entry and learn what to check when you need separate space under one roof.",
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/mukilteo-multigen-may-2026',
  },
  openGraph: {
    title: "What I’d look for in a Mukilteo split-entry home",
    description: "Take a look at a remodeled Mukilteo split-entry and learn what to check when you need separate space under one roof.",
    url: 'https://thepelhamgroupnw.com/blog/blog-mukilteo-multigen-may2026',
    images: ['/images/hero-01-aerial-neighborhood.jpg'],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "What I’d look for in a Mukilteo split-entry home",
    description: "Take a look at a remodeled Mukilteo split-entry and learn what to check when you need separate space under one roof.",
    images: ['/images/hero-01-aerial-neighborhood.jpg'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
