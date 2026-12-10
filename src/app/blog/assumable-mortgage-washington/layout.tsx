import type { Metadata } from 'next';

const URL = 'https://thepelhamgroupnw.com/blog/assumable-mortgage-washington';
const IMG = 'https://thepelhamgroupnw.com/images/kim-with-client-on-couch.jpg';
const TITLE = "Assumable Mortgages in Washington: What Buyers Should Know";
const DESC =
  "See which seller mortgages may qualify for assumption, how to cover the seller’s equity, and what to ask before you make an offer.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'assumable mortgage Washington',
    'can I assume the seller mortgage',
    'assumable loan Snohomish County',
    'FHA assumable loan Washington',
    'VA loan assumption Washington',
    'take over seller low interest rate',
    'buy a house pay less than rent Washington',
    'first time home buyer Everett',
    'Kim Pelham',
    'The Pelham Group NW',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Can I take over the seller’s mortgage in Washington?",
    description:
      "See which seller mortgages may qualify for assumption, how to cover the seller’s equity, and what to ask before you make an offer.",
    images: [{ url: IMG, width: 1024, height: 683, alt: 'Kim Pelham talking with a client at home' }],
    type: 'article',
    url: URL,
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-10-01T09:00:00-07:00',
    modifiedTime: '2026-10-01T09:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Buyer Strategy',
    tags: ['assumable mortgage', 'FHA', 'VA loan', 'first time buyer', 'interest rates', 'Snohomish County'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Can I take over the seller’s mortgage in Washington?",
    description: "See which seller mortgages may qualify for assumption, how to cover the seller’s equity, and what to ask before you make an offer.",
    images: [IMG],
  },
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

export default function AssumableLayout({ children }: { children: React.ReactNode }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Can I take over the seller’s mortgage in Washington?",
    description: DESC,
    image: { '@type': 'ImageObject', url: IMG, width: 1024, height: 683 },
    datePublished: '2026-10-01T09:00:00-07:00',
    dateModified: '2026-10-01T09:00:00-07:00',
    author: {
      '@type': 'Person',
      '@id': 'https://thepelhamgroupnw.com/#kim',
      name: 'Kim Pelham',
      url: 'https://thepelhamgroupnw.com/about',
      jobTitle: 'Real Estate Broker',
      sameAs: ['https://www.linkedin.com/in/kimpelham/'],
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://thepelhamgroupnw.com/#organization',
      name: 'The Pelham Group NW',
      sameAs: ['https://www.facebook.com/PelhamGroupNW'],
    },
    url: URL,
    mainEntityOfPage: { '@type': 'WebPage', '@id': URL },
    articleSection: 'Buyer Strategy',
    keywords:
      'assumable mortgage, FHA assumption, VA loan assumption, USDA, equity gap, interest rates, first time buyer, Snohomish County, King County, Washington',
    inLanguage: 'en-US',
    about: [
      { '@type': 'Place', name: 'Snohomish County, Washington' },
      { '@type': 'Thing', name: 'Assumable mortgage' },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {children}
    </>
  );
}
