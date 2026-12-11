import type { Metadata } from 'next';

const TITLE = "Staging an Occupied Home in Snohomish County | Kim Pelham";
const DESC =
  "Kim shares how she stages a house while the owners still live there, what sellers can keep and how she plans for showings.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'home staging Snohomish County',
    'occupied home staging',
    'staging while living in your home',
    'home staging Everett WA',
    'staging ROI',
    'staging psychology',
    'Kim Pelham staging',
    'The Pelham Group NW',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "What Nine Years of Staging Lived-In Homes Taught Me",
    description:
      "Kim shares how she stages a house while the owners still live there, what sellers can keep and how she plans for showings.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/hero-02-warm-kitchen.jpg',
        width: 1200,
        height: 630,
        alt: 'A warm staged kitchen in a Snohomish County home',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/staging-occupied-homes-nine-years',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-08-18T08:00:00-07:00',
    modifiedTime: '2026-08-18T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Seller Strategy',
    tags: ['staging', 'occupied homes', 'seller strategy', 'Kim Pelham'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/staging-occupied-homes-nine-years',
  },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
