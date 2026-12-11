import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Selling a Parent’s Home in Washington | Kim Pelham",
  description: "A practical order for selling a parent’s home: confirm who can sign, protect the property, sort belongings, and decide what to fix before listing.",
  openGraph: {
    title: "Selling a parent's home in Washington: where to start",
    description: "A practical order for selling a parent’s home: confirm who can sign, protect the property, sort belongings, and decide what to fix before listing.",
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/selling-parents-home-washington-estate-sale' },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
