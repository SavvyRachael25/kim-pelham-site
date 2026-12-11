import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Selling a Home in a Cooling Snohomish County Market",
  description: "A June 2026 market look at Everett, Mill Creek and Bothell, with practical advice on fixing, staging and pricing a home.",
  openGraph: {
    title: "Selling in Snohomish County when the market cools",
    description: "A June 2026 market look at Everett, Mill Creek and Bothell, with practical advice on fixing, staging and pricing a home.",
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/snohomish-cooling-market-sellers-2026' },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
