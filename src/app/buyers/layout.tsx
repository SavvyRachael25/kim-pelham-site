import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Buy a Home in Snohomish County | Kim Pelham Real Estate',
  description:
    "Buying in Snohomish County? Kim Pelham helps you compare homes, understand an offer and get from acceptance to keys.",
  openGraph: {
    title: 'Buy a Home in Snohomish County | Kim Pelham Real Estate',
    description:
      "Buying in Snohomish County? Kim Pelham helps you compare homes, understand an offer and get from acceptance to keys.",
    images: ['/images/kim-with-client-on-couch.jpg'],
    type: 'website',
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/buyers',
  },
};

export default function BuyersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thepelhamgroupnw.com" },
              { "@type": "ListItem", "position": 2, "name": "Buy a Home in Snohomish County", "item": "https://thepelhamgroupnw.com/buyers" }
            ]
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How much do I need to bring to closing?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "It depends on the loan, the price and whether you qualify for assistance. Ask a lender to put the down payment, fees, taxes and other closing costs on one page before you decide what you can afford."
                }
              },
              {
                "@type": "Question",
                "name": "What’s the difference between preapproval and prequalification?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "A prequalification is generally an early estimate. A preapproval typically involves more review, but it isn’t a final loan commitment. Ask the lender what they’ve checked and what they still need from you."
                }
              },
              {
                "@type": "Question",
                "name": "How can I compare places before moving to Snohomish County?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Start with the address. Drive the route you’ll actually use, check public services and transit, and ask the county about parcel issues that matter for that property. Visit at different times if you can. I can point you to public sources so you can decide what works for you."
                }
              },
              {
                "@type": "Question",
                "name": "What happens after I make an offer?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "If the seller accepts, put your deposit and inspection deadlines on the calendar. Your lender and escrow will explain the next steps and confirm when you’ll need to sign. We’ll work from the dates in your contract."
                }
              },
              {
                "@type": "Question",
                "name": "Is now a good time to buy?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "I’d start with your plans and the payment you can handle, not a prediction about next month. Then we can look at the homes in your price range and what similar properties have sold for."
                }
              }
            ]
          })
        }}
      />
      {children}
    </>
  );
}
