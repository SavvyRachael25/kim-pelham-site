import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Practical Home Staging Tips for Sellers | Kim Pelham",
  description: "Make it easier for buyers to understand your home with a few staging adjustments to layout, light, scale and clutter.",
  openGraph: {
    title: "Help buyers picture themselves in your home",
    description: "Make it easier for buyers to understand your home with a few staging adjustments to layout, light, scale and clutter.",
    images: ['/images/staging-01-living-room.jpg'],
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/staging-psychology' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>

      {children}
    </>
  );
}
