import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Senior Downsizing in Snohomish County | Kim Pelham",
  description: "Work through a later-life move one decision at a time, from choosing the next home to sorting belongings and preparing to sell.",
  openGraph: {
    title: "Downsizing in Snohomish County, at Your Own Pace",
    description: "Work through a later-life move one decision at a time, from choosing the next home to sorting belongings and preparing to sell.",
    images: ['/images/kim-with-door-cropped.jpg'],
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/senior-downsizing' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>

      {children}
    </>
  );
}
