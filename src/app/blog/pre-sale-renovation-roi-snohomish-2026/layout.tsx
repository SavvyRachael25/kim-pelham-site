import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Should You Renovate Before Selling? | Snohomish County",
  description: "Before you remodel, see which repairs and updates may be worth doing, what to leave alone, and how to set a realistic pre-sale budget.",
  openGraph: {
    title: "Should you renovate before selling your Snohomish County home?",
    description: "Before you remodel, see which repairs and updates may be worth doing, what to leave alone, and how to set a realistic pre-sale budget.",
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/pre-sale-renovation-roi-snohomish-2026' },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
