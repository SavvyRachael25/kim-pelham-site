import type { Metadata } from 'next';

const URL = 'https://thepelhamgroupnw.com/blog/seattle-home-prices-dropping-what-it-means';
const IMG = 'https://thepelhamgroupnw.com/images/blog-seattle-prices-2026-12.jpg';
const HEADLINE = 'Seattle Leads the Nation in Home Price Declines: What Does That Mean for Snohomish County?';
const TITLE = 'Seattle Leads the Nation in Home Price Declines: What It Means for Snohomish County | Kim Pelham';
const DESC =
  "KUOW reported that Seattle's single-family home prices declined more over the past year than any other major city's. Broker Kim Pelham explains what is driving it, what the November 2026 NWMLS report shows for Snohomish County, and what buyers and sellers should be doing right now.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'Seattle home prices dropping',
    'Seattle home prices falling fastest',
    'what falling Seattle home prices mean for Snohomish County',
    'sell house spring 2027 Snohomish County',
    'Snohomish County real estate December 2026',
    'Kim Pelham real estate broker',
    'The Pelham Group NW',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: HEADLINE,
    description:
      "Seattle leads the nation in home price declines. Broker Kim Pelham explains what it means for Snohomish County buyers and sellers.",
    images: [{ url: IMG, width: 1200, height: 630, alt: "Kim Pelham by the water, with the words: Seattle's home prices are falling faster than anywhere else in the country. Strategy is needed for both buyers and sellers." }],
    type: 'article',
    url: URL,
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-12-03T08:00:00-08:00',
    modifiedTime: '2026-12-09T15:00:00-08:00',
    authors: ['Kim Pelham'],
    section: 'Market Updates',
    tags: ['Seattle', 'home prices', 'Snohomish County', 'December 2026', 'Kim Pelham', 'market update'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seattle Leads the Nation in Home Price Declines',
    description: 'Kim Pelham explains what it means for Snohomish County buyers and sellers.',
    images: [IMG],
  },
  alternates: { canonical: URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

export default function SeattleHomePricesDroppingLayout({ children }: { children: React.ReactNode }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: HEADLINE,
    alternativeHeadline: 'Seattle Home Prices and What They Mean for Snohomish County, December 2026',
    description: DESC,
    image: { '@type': 'ImageObject', url: IMG, width: 1200, height: 630 },
    datePublished: '2026-12-03T08:00:00-08:00',
    dateModified: '2026-12-09T15:00:00-08:00',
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
    keywords: 'Seattle home prices, Snohomish County real estate, selling in spring, buying, Kim Pelham',
    inLanguage: 'en-US',
    citation: [
      {
        '@type': 'CreativeWork',
        name: "Seattle area has nation's fastest dropping home prices, report says",
        url: 'https://www.kuow.org/economy/2026-11-27/seattle-area-has-nations-fastest-dropping-home-prices-report-says',
        datePublished: '2026-11-27',
      },
      {
        '@type': 'CreativeWork',
        name: 'Northwest MLS Market Snapshot, November 2026',
        url: 'https://www.nwmls.com/market-snapshot-november-2026/',
        datePublished: '2026-12-03',
      },
    ],
    about: [
      { '@type': 'Place', name: 'Seattle, Washington' },
      { '@type': 'Place', name: 'Snohomish County, Washington' },
    ],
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
