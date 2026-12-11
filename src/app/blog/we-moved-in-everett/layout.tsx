import type { Metadata } from 'next';

const TITLE = "The Pelham Group NW Moved Offices in Everett | Kim Pelham";
const DESC =
  "Kim and Brien settle into a new Everett office and find a mountain view, a stack of saved notes and a few boxes left to unpack.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'Kim Pelham office move',
    'The Pelham Group NW Everett',
    'Pelham Group new office',
    'Snohomish County real estate broker',
    'Kim Pelham letter',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com' }],
  openGraph: {
    title: TITLE,
    description: DESC,
    url: 'https://thepelhamgroupnw.com/blog/we-moved-in-everett',
    siteName: 'The Pelham Group NW',
    images: [
      {
        url: 'https://thepelhamgroupnw.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Kim Pelham, The Pelham Group NW.',
      },
    ],
    type: 'article',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESC,
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/we-moved-in-everett',
  },
};

export default function MovedLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
