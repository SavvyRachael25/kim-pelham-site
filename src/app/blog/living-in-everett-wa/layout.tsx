import type { Metadata } from 'next';

const TITLE = "Living in Everett, WA | Kim Pelham’s Home Buyer Guide";
const DESC =
  "Compare Everett homes by commute, transit, waterfront access, parks and the things you need close by on an ordinary day.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'living in Everett WA',
    'moving to Everett Washington',
    'Everett WA home buyers guide',
    'Everett housing market',
    'Everett WA schools',
    'Everett commute Seattle Sounder',
    'relocating to Snohomish County',
    'Kim Pelham',
    'The Pelham Group NW',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Thinking About Living in Everett? Start With Your Everyday Route",
    description:
      "Compare Everett homes by commute, transit, waterfront access, parks and the things you need close by on an ordinary day.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/neighborhood-01-everett-marina.jpg',
        width: 1200,
        height: 630,
        alt: 'The Everett marina on Port Gardner Bay',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/living-in-everett-wa',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-08-30T09:00:00-07:00',
    modifiedTime: '2026-08-30T09:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Neighborhood Guides',
    tags: ['Everett', 'neighborhood guide', 'buyers', 'relocation', 'Kim Pelham'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/living-in-everett-wa',
  },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
