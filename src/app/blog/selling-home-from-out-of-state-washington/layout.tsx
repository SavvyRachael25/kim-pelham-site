import type { Metadata } from 'next';

const TITLE = "Selling a Washington Home From Out of State | Kim Pelham";
const DESC =
  "A practical plan for selling a Snohomish County home from afar, from keys and cleanout to signing and escrow.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'sell house from out of state',
    'selling a home remotely Washington',
    'out of state seller Snohomish County',
    'sell parents house from another state',
    'remote real estate closing Washington',
    'Kim Pelham broker Everett',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Selling a Snohomish County Home When You Live Out of State",
    description:
      "A practical plan for selling a Snohomish County home from afar, from keys and cleanout to signing and escrow.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/arlington/arlington-01.jpg',
        width: 1200,
        height: 630,
        alt: 'A Snohomish County home sold by The Pelham Group NW',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/selling-home-from-out-of-state-washington',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-08-18T08:00:00-07:00',
    modifiedTime: '2026-08-18T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Seller Strategy',
    tags: ['out of state sellers', 'remote selling', 'estate sales', 'Kim Pelham'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/selling-home-from-out-of-state-washington',
  },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
