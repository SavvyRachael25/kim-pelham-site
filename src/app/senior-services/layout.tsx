import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Senior Real Estate Services | Senior Move Specialist | Snohomish County',
  description:
    'Kim Pelham is a Senior Move Specialist helping seniors and families navigate downsizing, estate sales, and senior transitions across Snohomish County.',
  openGraph: {
    title: 'Senior Real Estate Services | Senior Move Specialist | Snohomish County',
    description:
      'Kim Pelham is a Senior Move Specialist helping seniors and families navigate downsizing, estate sales, and senior transitions across Snohomish County.',
    images: ['/images/kim-with-door-cropped.jpg'],
    type: 'website',
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/senior-services',
  },
};

export default function SeniorServicesLayout({ children }: { children: React.ReactNode }) {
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
              { "@type": "ListItem", "position": 2, "name": "Senior Real Estate Services", "item": "https://thepelhamgroupnw.com/senior-services" }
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
                "name": "What can you help with when I’m downsizing?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "I can help you plan the real estate side: what the house may sell for, what’s worth doing before listing, and how to build a timeline that works for you."
                }
              },
              {
                "@type": "Question",
                "name": "How long does it take to get ready?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "It depends on the house, the amount you want to sort and what needs to happen next. I’d start with your move date, then work backward without assuming every job has to happen first."
                }
              },
              {
                "@type": "Question",
                "name": "What should I do with furniture and belongings before listing?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Decide what needs to stay in the house while you’re living there, what you know you’re taking, and what can wait. If you need a mover or another specialist, ask about their services and fees directly."
                }
              },
              {
                "@type": "Question",
                "name": "How do I know what furniture will fit?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Measure the rooms, doors and hallways at the next home before deciding what to move. Ask a mover if you need help checking access."
                }
              },
              {
                "@type": "Question",
                "name": "What should I look for in my next home?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "I’d start with the way you use your space. Check entrances, stairs, parking, room dimensions and the route to the places you visit often. For any association rules, read the actual documents for the property."
                }
              },
              {
                "@type": "Question",
                "name": "Will downsizing affect what I sell for?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The asking price depends on the home and the market. We’ll look at comparable sales and talk through the cost of any work before deciding what’s worth doing."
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
