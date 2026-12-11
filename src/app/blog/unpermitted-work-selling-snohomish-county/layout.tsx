import type { Metadata } from 'next';

const TITLE = "Selling a Home With Unpermitted Work in Snohomish County | Kim Pelham";
const DESC =
  "Can’t find a permit for a finished basement or remodel? Here’s how to check the records and decide what to investigate before listing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'unpermitted work selling house Washington',
    'sell house unpermitted addition Snohomish County',
    'Form 17 seller disclosure Washington',
    'unpermitted remodel disclosure',
    'retroactive permit Snohomish County',
    'Kim Pelham broker',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Found a remodel with no permit record? Start here before you sell",
    description:
      "Can’t find a permit for a finished basement or remodel? Here’s how to check the records and decide what to investigate before listing.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/hero-02-warm-kitchen.jpg',
        width: 1200,
        height: 630,
        alt: 'A remodeled kitchen in a Snohomish County home',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/unpermitted-work-selling-snohomish-county',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-08-18T08:00:00-07:00',
    modifiedTime: '2026-08-18T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Seller Strategy',
    tags: ['unpermitted work', 'seller disclosure', 'pre-sale repairs', 'Kim Pelham'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/unpermitted-work-selling-snohomish-county',
  },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
