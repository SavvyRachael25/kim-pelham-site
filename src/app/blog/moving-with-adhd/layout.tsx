import type { Metadata } from 'next';

const TITLE = "Moving With ADHD: Practical Packing and Unpacking Tips";
const DESC =
  "Kim Pelham talks with ADHD coach Stephanie Galindo about familiar routines, asking for help and making a move feel more manageable.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'moving with ADHD',
    'ADHD and moving house',
    'why is moving so hard with ADHD',
    'ADHD coach Snohomish County',
    'Stephanie Galindo ADHD coach',
    'executive function moving',
    'downsizing with ADHD',
    'Home Transition Team Snohomish County',
    'Community Spotlight Kim Pelham',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com' }],
  openGraph: {
    title: TITLE,
    description: DESC,
    url: 'https://thepelhamgroupnw.com/blog/moving-with-adhd',
    siteName: 'The Pelham Group NW',
    images: [
      {
        url: 'https://thepelhamgroupnw.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Kim Pelham, The Pelham Group NW.',
      },
    ],
    type: 'article',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESC,
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/moving-with-adhd',
  },
};

export default function MovingWithAdhdLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
