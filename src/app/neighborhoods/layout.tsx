import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Snohomish County Neighborhoods | Everett, Bothell, Mill Creek & More',
  description:
    "Compare places around Snohomish County by local routes, public amenities and property details, with practical tips from Kim Pelham.",
  openGraph: {
    title: 'Snohomish County Neighborhoods | Everett, Bothell, Mill Creek & More',
    description:
      "Compare places around Snohomish County by local routes, public amenities and property details, with practical tips from Kim Pelham.",
    images: ['/images/neighborhood-01-everett-marina.jpg'],
    type: 'website',
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/neighborhoods',
  },
};

export default function NeighborhoodsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
