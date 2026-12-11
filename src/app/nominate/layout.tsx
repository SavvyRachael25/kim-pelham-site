import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best of Snohomish County | The Pelham Group NW',
  description: 'Thank you to our neighbors for supporting Kim Pelham in The Daily Herald Best of Snohomish County readers’ choice awards.',
  alternates: { canonical: 'https://thepelhamgroupnw.com/nominate' },
  openGraph: {
    title: 'Best of Snohomish County',
    description: 'A thank-you from Kim Pelham to the neighbors who nominated her.',
    images: [{ url: 'https://thepelhamgroupnw.com/images/kim-by-water.jpg', width: 1024, height: 683, alt: 'Kim Pelham on the Everett waterfront' }],
    url: 'https://thepelhamgroupnw.com/nominate',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
