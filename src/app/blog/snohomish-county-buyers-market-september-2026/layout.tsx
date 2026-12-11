import type { Metadata } from 'next';

const URL = 'https://thepelhamgroupnw.com/blog/snohomish-county-buyers-market-september-2026';
const IMG = 'https://thepelhamgroupnw.com/images/neighborhood-lake-stevens-aerial.jpg';
const HEADLINE = "More homes for sale in Snohomish County. Was it a buyer’s market?";
const TITLE = "Snohomish County Buyer’s Market? August 2026 Numbers Explained";
const DESC =
  "Kim Pelham explains what August 2026 inventory and sales figures meant for buyers and sellers in Snohomish County.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "Snohomish County buyer's market 2026",
    'Snohomish County housing inventory August 2026',
    'Snohomish County real estate market September 2026',
    'Snohomish County median home price 2026',
    'is it a buyers market in Snohomish County',
    'Snohomish County homes for sale increase',
    'NWMLS August 2026 market snapshot',
    'Kim Pelham real estate broker',
    'The Pelham Group NW',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: HEADLINE,
    description:
      "Kim Pelham explains what August 2026 inventory and sales figures meant for buyers and sellers in Snohomish County.",
    images: [{ url: IMG, width: 1200, height: 630, alt: 'Aerial view of homes around Lake Stevens in Snohomish County' }],
    type: 'article',
    url: URL,
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-09-15T08:00:00-07:00',
    modifiedTime: '2026-09-15T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Market Updates',
    tags: ['Snohomish County', "buyer's market", 'housing inventory', 'September 2026', 'Kim Pelham', 'market update'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "More homes for sale in Snohomish County. Was it a buyer’s market?",
    description: "Kim Pelham explains what August 2026 inventory and sales figures meant for buyers and sellers in Snohomish County.",
    images: [IMG],
  },
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

export default function BuyersMarketSeptember2026Layout({ children }: { children: React.ReactNode }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: HEADLINE,
    alternativeHeadline: "More homes for sale in Snohomish County. Was it a buyer’s market?",
    description: DESC,
    image: { '@type': 'ImageObject', url: IMG, width: 1200, height: 630 },
    datePublished: '2026-09-15T08:00:00-07:00',
    dateModified: '2026-09-15T08:00:00-07:00',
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
    articleSection: 'Market Updates',
    keywords:
      "Snohomish County real estate, buyer's market, housing inventory, August 2026, NWMLS, mortgage rates, Kim Pelham",
    inLanguage: 'en-US',
    wordCount: 1050,
    citation: [
      {
        '@type': 'CreativeWork',
        name: 'NWMLS August 2026 Market Snapshot: Homebuyers Gain More Choices as Sales and Prices Ease',
        url: 'https://www.nwmls.com/homebuyers-gain-more-choices-as-sales-and-prices-ease/',
        datePublished: '2026-09-03',
      },
    ],
    about: [{ '@type': 'Place', name: 'Snohomish County, Washington' }],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thepelhamgroupnw.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://thepelhamgroupnw.com/blog' },
      { '@type': 'ListItem', position: 3, name: HEADLINE, item: URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  );
}
