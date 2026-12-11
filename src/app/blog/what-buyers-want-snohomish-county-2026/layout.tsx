import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "What Buyers Notice on a Home Tour | Kim Pelham",
  description: "A practical walk-through for Snohomish County sellers: prepare the rooms people use, make repairs easy to understand, and price against real alternatives.",
  openGraph: {
    title: "What buyers notice first in a Snohomish County home",
    description: "A practical walk-through for Snohomish County sellers: prepare the rooms people use, make repairs easy to understand, and price against real alternatives.",
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/what-buyers-want-snohomish-county-2026' },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
