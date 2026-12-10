import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "The First 72 Hours After Listing Your Home | Kim Pelham",
  description: "A practical first-three-days plan for Snohomish County sellers: prepare before listing, make showings easy, and know how to read early feedback.",
  openGraph: {
    title: "What to do in the first 72 hours after listing your home",
    description: "A practical first-three-days plan for Snohomish County sellers: prepare before listing, make showings easy, and know how to read early feedback.",
    images: ['/images/hero-02-warm-kitchen.jpg'],
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/first-72-hours' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {"@type": "Question", "name": "When should I start getting the house ready?", "acceptedAnswer": {"@type": "Answer", "text": "Start a few weeks ahead if you can. Give yourself enough time for cleaning, staging, photos, a pricing check, and making a showing plan you can live with."}},
              {"@type": "Question", "name": "How quickly will buyers see my listing?", "acceptedAnswer": {"@type": "Answer", "text": "People with saved searches may see it quickly. Listing sites don’t all update at the same speed, so check your listing again after giving the information time to reach them."}},
              {"@type": "Question", "name": "What if nobody has made an offer by day three?", "acceptedAnswer": {"@type": "Answer", "text": "Look at showing requests, access, feedback and what comparable homes are doing. Use those facts to decide whether anything needs adjusting."}},
              {"@type": "Question", "name": "Should I accept the first offer?", "acceptedAnswer": {"@type": "Answer", "text": "Take it seriously and check the response deadline. Compare the price, any seller credits, financing, inspection terms and closing date before deciding."}},
              {"@type": "Question", "name": "What should I ask my broker after launch?", "acceptedAnswer": {"@type": "Answer", "text": "Agree on a check-in after the first few days. Ask how many showings were requested, how many happened, and whether any feedback repeated."}},
            ]
          })
        }}
      />
      {children}
    </>
  );
}
