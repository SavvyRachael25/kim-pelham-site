import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Snohomish County May 2026 Housing Market Update | Kim Pelham",
  description:
    "Kim Pelham explains what 58% more active listings in Snohomish County meant for spring 2026 buyers and sellers.",
  keywords: [
    'Snohomish County real estate market May 2026',
    'Snohomish County housing market update',
    'NWMLS market report',
    'Snohomish median home price 2026',
    'Snohomish County months of inventory',
    'Snohomish County days on market',
    'mortgage rates May 2026',
    'Kim Pelham real estate broker',
    'Pelham Group NW',
    'Everett WA real estate market',
    'Marysville real estate',
    'Mukilteo real estate',
    'Snohomish County sellers market',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Snohomish County in May 2026: More choices, fewer shortcuts",
    description:
      "Kim Pelham explains what 58% more active listings in Snohomish County meant for spring 2026 buyers and sellers.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/potlatch-brien-sunset-golden.jpg',
        width: 1200,
        height: 900,
        alt: 'Snohomish County Puget Sound waterfront, May 2026',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/snohomish-market-may-2026',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-05-15T08:00:00-07:00',
    modifiedTime: '2026-05-15T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Market Updates',
    tags: ['Snohomish County', 'real estate market', 'May 2026', 'Kim Pelham', 'NWMLS'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Snohomish County in May 2026: More choices, fewer shortcuts",
    description:
      "Kim Pelham explains what 58% more active listings in Snohomish County meant for spring 2026 buyers and sellers.",
    images: ['https://thepelhamgroupnw.com/images/potlatch-brien-sunset-golden.jpg'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/snohomish-market-may-2026',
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

export default function MayMarketLayout({ children }: { children: React.ReactNode }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Snohomish County in May 2026: More choices, fewer shortcuts",
    alternativeHeadline: "Snohomish County in May 2026: More choices, fewer shortcuts",
    description:
      "Kim Pelham explains what 58% more active listings in Snohomish County meant for spring 2026 buyers and sellers.",
    image: {
      '@type': 'ImageObject',
      url: 'https://thepelhamgroupnw.com/images/potlatch-brien-sunset-golden.jpg',
      width: 1200,
      height: 900,
    },
    datePublished: '2026-05-15T08:00:00-07:00',
    dateModified: '2026-05-15T08:00:00-07:00',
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
    url: 'https://thepelhamgroupnw.com/blog/snohomish-market-may-2026',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://thepelhamgroupnw.com/blog/snohomish-market-may-2026',
    },
    articleSection: 'Market Updates',
    keywords:
      'Snohomish County real estate, May 2026 market update, NWMLS, months of inventory, median home price, mortgage rates, Kim Pelham',
    inLanguage: 'en-US',
    wordCount: 900,
    about: [
      {
        '@type': 'Place',
        name: 'Snohomish County, Washington',
      },
    ],
    citation: [
      {
        '@type': 'CreativeWork',
        name: 'NWMLS April 2026 Market Report',
        url: 'https://www.nwrealtor.com/2026/05/07/nwmls-april-2026-market-report/',
      },
      {
        '@type': 'CreativeWork',
        name: 'NWMLS Monthly Market Snapshot',
        url: 'https://www.nwmls.com/real-estate-news/monthly-market-snapshot/',
      },
      {
        '@type': 'CreativeWork',
        name: 'Freddie Mac Primary Mortgage Market Survey',
        url: 'https://www.freddiemac.com/pmms',
      },
      {
        '@type': 'CreativeWork',
        name: 'The Madrona Group Snohomish County Housing Market Data',
        url: 'https://www.themadronagroup.com/snohomish-county-housing-market/',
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
        name: 'Snohomish County May 2026 Market Update',
        item: 'https://thepelhamgroupnw.com/blog/snohomish-market-may-2026',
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
