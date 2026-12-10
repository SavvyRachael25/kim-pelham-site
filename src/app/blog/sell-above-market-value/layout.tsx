import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Home Staging and Pricing in Snohomish County | Kim Pelham",
  description: "See how Kim Pelham prepares lived-in homes for photos, prices from nearby sales, and helps Snohomish County sellers compare offers.",
  openGraph: {
    title: "The staging and pricing plan I use before a home goes on the market",
    description: "See how Kim Pelham prepares lived-in homes for photos, prices from nearby sales, and helps Snohomish County sellers compare offers.",
    images: ['/images/hero-02-warm-kitchen.jpg'],
    type: 'article',
  },
  alternates: { canonical: 'https://thepelhamgroupnw.com/blog/sell-above-market-value' },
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
              {"@type": "Question", "name": "How much does home staging cost?", "acceptedAnswer": {"@type": "Answer", "text": "Ask for a written estimate that says what is included. A consultation, arranging your existing furniture and renting furniture for a vacant home aren’t the same job."}},
              {"@type": "Question", "name": "Can staging help buyers picture living in a home?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. In the 2025 NAR staging survey, 83% of responding buyers’ agents said it helped. That isn’t a prediction for your particular home."}},
              {"@type": "Question", "name": "How do you decide where to price a home?", "acceptedAnswer": {"@type": "Answer", "text": "Start with nearby comparable sales, then look at what buyers can choose from now. Condition and features matter, and so does which listings a buyer sees at their search limit."}},
              {"@type": "Question", "name": "What should I compare when there’s more than one offer?", "acceptedAnswer": {"@type": "Answer", "text": "Put likely proceeds, credits, financing, inspection terms and closing dates side by side. The highest headline price might not be the best choice for you."}},
              {"@type": "Question", "name": "Does every home need full staging?", "acceptedAnswer": {"@type": "Answer", "text": "No. I’d start by seeing what you already have. Clearing surfaces or moving a piece of furniture may be enough to help buyers understand the room."}},
            ]
          })
        }}
      />
      {children}
    </>
  );
}
