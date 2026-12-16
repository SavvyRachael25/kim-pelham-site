import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'What to Fix Before Selling Your Home in Snohomish County',
  description:
    'Preparing to sell your Snohomish County home? Learn which repairs, updates and staging decisions may be worth making before listing.',
  openGraph: {
    title: 'What Should You Fix Before Selling Your Home?',
    description:
      'Preparing to sell your Snohomish County home? Learn which repairs, updates and staging decisions may be worth making before listing.',
    type: 'article',
    images: ['/images/post/17104-staged-living-2026-09.jpg'],
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/what-to-fix-before-selling-your-home' },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
