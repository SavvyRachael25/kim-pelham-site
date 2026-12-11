import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "High-Bank Waterfront on Potlatch Beach Road, Marysville",
  description:
    "Kim Pelham revisits a spring 2026 Marysville waterfront listing and explains what to look for when buying on a high bank.",
  openGraph: {
    title: "A Puget Sound view from Potlatch Beach Road",
    description:
      "Kim Pelham revisits a spring 2026 Marysville waterfront listing and explains what to look for when buying on a high bank.",
    images: [{ url: '/images/potlatch-01-aerial.jpg', width: 1536, height: 1152 }],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/potlatch-beach-road-marysville-waterfront',
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/potlatch-beach-road-marysville-waterfront',
  },
};

export default function PotlatchBlogLayout({ children }: { children: React.ReactNode }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: "A Puget Sound view from Potlatch Beach Road",
    description:
      "Kim Pelham revisits a spring 2026 Marysville waterfront listing and explains what to look for when buying on a high bank.",
    image: 'https://thepelhamgroupnw.com/images/property-03-lake-stevens-waterfront.jpg',
    datePublished: '2026-04-17',
    dateModified: '2026-04-17',
    author: {
      '@type': 'Person',
      name: 'Kim Pelham',
      url: 'https://thepelhamgroupnw.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'The Pelham Group NW',
      url: 'https://thepelhamgroupnw.com',
    },
    url: 'https://thepelhamgroupnw.com/blog/potlatch-beach-road-marysville-waterfront',
    mainEntityOfPage: 'https://thepelhamgroupnw.com/blog/potlatch-beach-road-marysville-waterfront',
    keywords: [
      'Potlatch Beach Road',
      'Marysville waterfront homes',
      'Snohomish County waterfront',
      'homes for sale Marysville WA',
      'Puget Sound waterfront',
      'Kim Pelham',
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
        name: 'Waterfront Living on Potlatch Beach Road',
        item: 'https://thepelhamgroupnw.com/blog/potlatch-beach-road-marysville-waterfront',
      },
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
