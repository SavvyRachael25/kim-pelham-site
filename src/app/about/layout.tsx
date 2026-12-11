import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Kim Pelham | Snohomish County Real Estate Broker',
  description:
    "Meet Kim Pelham, a real estate broker who helps people buy, sell and get their homes ready in Snohomish County.",
  openGraph: {
    title: 'About Kim Pelham | Snohomish County Real Estate Broker',
    description:
      "Meet Kim Pelham, a real estate broker who helps people buy, sell and get their homes ready in Snohomish County.",
    images: ['/images/kim-headshot-msh.jpg'],
    type: 'website',
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/about',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
