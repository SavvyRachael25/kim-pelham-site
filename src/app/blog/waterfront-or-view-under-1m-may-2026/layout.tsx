import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Waterfront vs. View in Snohomish County | May 2026 Examples",
  description: "Compare two May 2026 listings in Marysville and Mukilteo and see what to check before you buy waterfront or a home with a view.",
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/waterfront-or-view-under-1m-may-2026',
  },
  openGraph: {
    title: "Waterfront or a View? Two Snohomish County Listings From May 2026",
    description: "Compare two May 2026 listings in Marysville and Mukilteo and see what to check before you buy waterfront or a home with a view.",
    url: 'https://thepelhamgroupnw.com/blog/waterfront-or-view-under-1m-may-2026',
    images: ['/images/blog-waterfront-or-view-og.jpg'],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Waterfront or a View? Two Snohomish County Listings From May 2026",
    description: "Compare two May 2026 listings in Marysville and Mukilteo and see what to check before you buy waterfront or a home with a view.",
    images: ['/images/blog-waterfront-or-view-og.jpg'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
