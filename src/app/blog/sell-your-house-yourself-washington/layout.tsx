import type { Metadata } from 'next';

const URL = 'https://thepelhamgroupnw.com/blog/sell-your-house-yourself-washington';
const IMG = 'https://thepelhamgroupnw.com/images/kim-with-client-on-couch.jpg';
const TITLE = "Selling Your Own Home in Washington | Kim Pelham";
const DESC =
  "Thinking about selling without an agent? Compare the work, costs and possible help you’ll need before deciding to list your Washington home yourself.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'for sale by owner Washington',
    'FSBO Washington State',
    'can I list FSBO on Zillow in Washington',
    'Zillow for sale by owner Washington',
    'limited service listing Washington',
    'flat fee MLS Snohomish County',
    'sell my house myself Everett',
    'buyer agent commission Washington',
    'Kim Pelham',
    'The Pelham Group NW',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Can you sell your own house in Washington? Here's what I'd compare",
    description:
      "Thinking about selling without an agent? Compare the work, costs and possible help you’ll need before deciding to list your Washington home yourself.",
    images: [{ url: IMG, width: 1024, height: 683, alt: 'Kim Pelham talking with a client at home' }],
    type: 'article',
    url: URL,
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-09-29T08:00:00-07:00',
    modifiedTime: '2026-09-29T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Seller Strategy',
    tags: ['for sale by owner', 'FSBO', 'Zillow', 'limited service listing', 'staging', 'Snohomish County'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Can you sell your own house in Washington? Here's what I'd compare",
    description: "Thinking about selling without an agent? Compare the work, costs and possible help you’ll need before deciding to list your Washington home yourself.",
    images: [IMG],
  },
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

export default function SellYourselfLayout({ children }: { children: React.ReactNode }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Can you sell your own house in Washington? Here's what I'd compare",
    description: DESC,
    image: { '@type': 'ImageObject', url: IMG, width: 1024, height: 683 },
    datePublished: '2026-09-29T08:00:00-07:00',
    dateModified: '2026-09-29T08:00:00-07:00',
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
    articleSection: 'Seller Strategy',
    keywords: 'for sale by owner, FSBO, Zillow, NWMLS, limited service listing, buyer agent commission, staging, Washington',
    inLanguage: 'en-US',
    about: [
      { '@type': 'Place', name: 'Snohomish County, Washington' },
      { '@type': 'Service', name: 'Limited service listing and for-sale-by-owner support' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thepelhamgroupnw.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://thepelhamgroupnw.com/blog' },
      { '@type': 'ListItem', position: 3, name: 'Can You Sell Your House Yourself in Washington?', item: URL },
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
