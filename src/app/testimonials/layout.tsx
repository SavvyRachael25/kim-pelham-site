import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Reviews | Kim Pelham',
  description:
    'Read what clients say about buying and selling with Kim Pelham in Snohomish County.',
  openGraph: {
    title: 'Client Reviews | Kim Pelham, The Pelham Group NW',
    description:
      'Read what clients say about buying and selling with Kim Pelham in Snohomish County.',
    images: [{ url: '/images/kim-with-client-on-couch.jpg', width: 1024, height: 683 }],
    type: 'website',
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/testimonials',
  },
};

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thepelhamgroupnw.com' },
      { '@type': 'ListItem', position: 2, name: 'Client Reviews', item: 'https://thepelhamgroupnw.com/testimonials' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
