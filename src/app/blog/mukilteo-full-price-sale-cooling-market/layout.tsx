import type { Metadata } from 'next';

const TITLE =
  "Mukilteo Home Sells for Full List Price | Kim Pelham";
const DESC =
  "A Mukilteo home closed for $975,000 in July 2026. See how Kim Pelham approached price, prep and patience when buyers had more choices.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'Mukilteo home sold full price',
    'sell home full price cooling market',
    'Mukilteo real estate 2026',
    'how to sell a house in a slow market',
    'home staging Snohomish County',
    'Home Transition Team Kim Pelham',
    'NWMLS 2513590',
    '4611 76th Street SW Mukilteo',
    'Kim Pelham real estate broker',
    'The Pelham Group NW',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "How we sold a Mukilteo home for its full list price",
    description:
      "A Mukilteo home closed for $975,000 in July 2026. See how Kim Pelham approached price, prep and patience when buyers had more choices.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/mukilteo-og-2026-05.jpg',
        width: 1200,
        height: 630,
        alt: 'The remodeled NW Contemporary home at 4611 76th Street SW in Mukilteo',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/mukilteo-full-price-sale-cooling-market',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-08-17T08:00:00-07:00',
    modifiedTime: '2026-08-17T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Case Studies',
    tags: ['Mukilteo', 'full price sale', 'case study', 'staging', 'Kim Pelham'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "How we sold a Mukilteo home for its full list price",
    description:
      "A Mukilteo home closed for $975,000 in July 2026. See how Kim Pelham approached price, prep and patience when buyers had more choices.",
    images: ['https://thepelhamgroupnw.com/images/mukilteo-og-2026-05.jpg'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/mukilteo-full-price-sale-cooling-market',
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

export default function MukilteoFullPriceSaleLayout({ children }: { children: React.ReactNode }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "How we sold a Mukilteo home for its full list price",
    alternativeHeadline: "How we sold a Mukilteo home for its full list price",
    description:
      "A Mukilteo home closed for $975,000 in July 2026. See how Kim Pelham approached price, prep and patience when buyers had more choices.",
    image: {
      '@type': 'ImageObject',
      url: 'https://thepelhamgroupnw.com/images/mukilteo-og-2026-05.jpg',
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
    url: 'https://thepelhamgroupnw.com/blog/mukilteo-full-price-sale-cooling-market',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://thepelhamgroupnw.com/blog/mukilteo-full-price-sale-cooling-market',
    },
    articleSection: 'Case Studies',
    keywords:
      'Mukilteo, full price sale, cooling market, home staging, honest pricing, Home Transition Team, Kim Pelham',
    inLanguage: 'en-US',
    wordCount: 1100,
    about: [
      {
        '@type': 'Place',
        name: 'Mukilteo, Washington',
      },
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
        name: 'How a Mukilteo Home Sold for Full Price in a Cooling Market',
        item: 'https://thepelhamgroupnw.com/blog/mukilteo-full-price-sale-cooling-market',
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
