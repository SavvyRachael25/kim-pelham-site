import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Snohomish County April 2026 Market Update | Kim Pelham",
  description:
    "Kim Pelham explains March 2026 inventory and spring offer activity, and revisits two Snohomish County listings from her April market note.",
  keywords: [
    'Snohomish County real estate market',
    'Snohomish housing market April 2026',
    'King County median home price',
    'Snohomish County median home price',
    'Everett real estate market',
    'Marysville waterfront home for sale',
    'multiple offers Snohomish County',
    'Kim Pelham real estate broker',
    'Pelham Group NW',
    'Potlatch Beach waterfront',
    'Snohomish County open house',
    'Snohomish months of inventory',
    'homes selling in days Snohomish',
    'real estate broker Everett WA',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Snohomish County in April 2026: A slower market can still move",
    description:
      "Kim Pelham explains March 2026 inventory and spring offer activity, and revisits two Snohomish County listings from her April market note.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/potlatch-brien-sunset-golden.jpg',
        width: 1200,
        height: 900,
        alt: 'Golden sunset over Puget Sound from 1406 Potlatch Beach Road, Marysville WA',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/snohomish-market-moving-multiple-offers-april-2026',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-04-24T08:00:00-07:00',
    modifiedTime: '2026-04-24T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Market Updates',
    tags: ['Snohomish County', 'King County', 'real estate market', 'April 2026', 'Kim Pelham'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Snohomish County in April 2026: A slower market can still move",
    description:
      "Kim Pelham explains March 2026 inventory and spring offer activity, and revisits two Snohomish County listings from her April market note.",
    images: ['https://thepelhamgroupnw.com/images/potlatch-brien-sunset-golden.jpg'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/snohomish-market-moving-multiple-offers-april-2026',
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

export default function PelhamPostLayout({ children }: { children: React.ReactNode }) {
  // Article schema with speakable spec for voice/answer engines
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "Snohomish County in April 2026: A slower market can still move",
    alternativeHeadline: "Snohomish County in April 2026: A slower market can still move",
    description:
      "Kim Pelham explains March 2026 inventory and spring offer activity, and revisits two Snohomish County listings from her April market note.",
    image: {
      '@type': 'ImageObject',
      url: 'https://thepelhamgroupnw.com/images/potlatch-brien-sunset-golden.jpg',
      width: 1200,
      height: 900,
    },
    datePublished: '2026-04-24T08:00:00-07:00',
    dateModified: '2026-04-24T08:00:00-07:00',
    author: {
      '@type': 'Person',
      name: 'Kim Pelham',
      url: 'https://thepelhamgroupnw.com/about',
      jobTitle: 'Real Estate Broker',
      worksFor: {
        '@type': 'Organization',
        name: 'The Pelham Group NW',
      },
      telephone: '+1-425-250-9422',
      email: 'hello@thepelhamgroupnw.com',
      knowsAbout: [
        'Snohomish County real estate',
        'King County real estate',
        'Waterfront properties',
        'Home staging',
        'Senior downsizing',
      ],
    },
    publisher: {
      '@type': 'Organization',
      name: 'The Pelham Group NW',
      url: 'https://thepelhamgroupnw.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://thepelhamgroupnw.com/images/thepelhamgroupnw-logo-new.png',
      },
    },
    url: 'https://thepelhamgroupnw.com/blog/snohomish-market-moving-multiple-offers-april-2026',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://thepelhamgroupnw.com/blog/snohomish-market-moving-multiple-offers-april-2026',
    },
    articleSection: 'Market Updates',
    keywords:
      'Snohomish County real estate, King County housing market, Snohomish median home price, multiple offers, waterfront, Potlatch Beach, Kim Pelham, April 2026 market update',
    inLanguage: 'en-US',
    wordCount: 950,
    about: [
      {
        '@type': 'Place',
        name: 'Snohomish County, Washington',
        containedInPlace: {
          '@type': 'State',
          name: 'Washington',
        },
      },
      {
        '@type': 'Place',
        name: 'King County, Washington',
      },
    ],
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ["h1", "#tldr"],
    },
    citation: [
      {
        '@type': 'CreativeWork',
        name: 'Northwest Multiple Listing Service Market Snapshot',
        url: 'https://www.nwmls.com/real-estate-news/monthly-market-snapshot/',
        publisher: {
          '@type': 'Organization',
          name: 'Northwest Multiple Listing Service',
        },
      },
    ],
  };

  // Breadcrumb schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://thepelhamgroupnw.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://thepelhamgroupnw.com/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Snohomish Real Estate Market April 2026',
        item: 'https://thepelhamgroupnw.com/blog/snohomish-market-moving-multiple-offers-april-2026',
      },
    ],
  };

  // Real estate agent schema (LocalBusiness) with geo coordinates
  const agentSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Kim Pelham, The Pelham Group NW',
    image: 'https://thepelhamgroupnw.com/images/kim-headshot-msh.jpg',
    telephone: '+1-425-250-9422',
    email: 'hello@thepelhamgroupnw.com',
    url: 'https://thepelhamgroupnw.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3201 Smith Ave Ste 406',
      addressLocality: 'Everett',
      addressRegion: 'WA',
      postalCode: '98201',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 47.9789,
      longitude: -122.2021,
    },
    areaServed: [
      { '@type': 'City', name: 'Everett' },
      { '@type': 'City', name: 'Snohomish' },
      { '@type': 'City', name: 'Marysville' },
      { '@type': 'City', name: 'Tulalip' },
      { '@type': 'City', name: 'Mill Creek' },
      { '@type': 'City', name: 'Lake Stevens' },
      { '@type': 'City', name: 'Lynnwood' },
      { '@type': 'City', name: 'Bothell' },
      { '@type': 'City', name: 'Martha Lake' },
      { '@type': 'AdministrativeArea', name: 'Snohomish County' },
      { '@type': 'AdministrativeArea', name: 'King County' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '19:00',
    },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agentSchema) }}
      />
      {children}
    </>
  );
}
