import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "How Much Is My Snohomish County Home Worth? | Kim Pelham",
  description: "See how Kim compares nearby sales, checks your home’s condition and uses online estimates without letting them set your price.",
  openGraph: {
    title: "How Much Is My Snohomish County Home Worth?",
    description: "See how Kim compares nearby sales, checks your home’s condition and uses online estimates without letting them set your price.",
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/how-much-is-my-home-worth-snohomish-county' },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
