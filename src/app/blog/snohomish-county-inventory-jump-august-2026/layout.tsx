import type { Metadata } from 'next';

const TITLE =
  "Snohomish County July 2026 Inventory: What Changed for Buyers";
const DESC =
  "Kim Pelham explains what July 2026 inventory growth meant for tours, offer terms and preparing a Snohomish County home for sale.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'Snohomish County housing inventory 2026',
    'Snohomish County real estate market August 2026',
    'Snohomish County homes for sale increase',
    'Snohomish County days on market',
    'is now a good time to sell Snohomish County',
    'Snohomish County buyers market 2026',
    'Kim Pelham real estate broker',
    'The Pelham Group NW',
    'Mukilteo home sold full price',
    'sale-to-list ratio Snohomish County',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Snohomish County had about a third more homes for sale in July",
    description:
      "Kim Pelham explains what July 2026 inventory growth meant for tours, offer terms and preparing a Snohomish County home for sale.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/hero-01-aerial-neighborhood.jpg',
        width: 1200,
        height: 630,
        alt: 'Aerial view of Snohomish County neighborhoods',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/snohomish-county-inventory-jump-august-2026',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-08-17T08:00:00-07:00',
    modifiedTime: '2026-08-17T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Market Updates',
    tags: ['Snohomish County', 'housing inventory', 'August 2026', 'Kim Pelham', 'market update'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Snohomish County had about a third more homes for sale in July",
    description:
      "Kim Pelham explains what July 2026 inventory growth meant for tours, offer terms and preparing a Snohomish County home for sale.",
    images: ['https://thepelhamgroupnw.com/images/hero-01-aerial-neighborhood.jpg'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/snohomish-county-inventory-jump-august-2026',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

export default function InventoryJumpAugust2026Layout({ children }: { children: React.ReactNode }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Snohomish County had about a third more homes for sale in July",
    alternativeHeadline: "Snohomish County had about a third more homes for sale in July",
    description:
      "Kim Pelham explains what July 2026 inventory growth meant for tours, offer terms and preparing a Snohomish County home for sale.",
    image: {
      '@type': 'ImageObject',
      url: 'https://thepelhamgroupnw.com/images/hero-01-aerial-neighborhood.jpg',
      width: 1200,
      height: 630,
    },
    datePublished: '2026-08-17T08:00:00-07:00',
    dateModified: '2026-08-17T08:00:00-07:00',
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
    url: 'https://thepelhamgroupnw.com/blog/snohomish-county-inventory-jump-august-2026',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://thepelhamgroupnw.com/blog/snohomish-county-inventory-jump-august-2026',
    },
    articleSection: 'Market Updates',
    keywords:
      'Snohomish County real estate, housing inventory, August 2026, days on market, sale-to-list ratio, Kim Pelham',
    inLanguage: 'en-US',
    wordCount: 1100,
    about: [
      {
        '@type': 'Place',
        name: 'Snohomish County, Washington',
      },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thepelhamgroupnw.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://thepelhamgroupnw.com/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: "Snohomish County had about a third more homes for sale in July",
        item: 'https://thepelhamgroupnw.com/blog/snohomish-county-inventory-jump-august-2026',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
