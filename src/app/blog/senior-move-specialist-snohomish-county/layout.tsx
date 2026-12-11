import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Finding a Senior Move Specialist in Snohomish County",
  description: "Find out how to interview a broker for a downsizing or family-home sale, what help to expect and when to bring in specialists.",
  openGraph: {
    title: "What to Ask a Senior Move Specialist in Snohomish County",
    description: "Find out how to interview a broker for a downsizing or family-home sale, what help to expect and when to bring in specialists.",
    images: ['/images/kim-with-door-cropped.jpg'],
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/senior-move-specialist-snohomish-county' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>

      {children}
    </>
  );
}
