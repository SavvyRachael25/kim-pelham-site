import type { Metadata } from 'next';

const TITLE = "Down Payment Assistance in Snohomish County | Kim Pelham";
const DESC =
  "A plain-English look at Washington’s Home Advantage, Opportunity, and Covenant programs, with questions to ask a lender about closing costs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'down payment assistance Washington State',
    'down payment assistance Snohomish County',
    'WSHFC Home Advantage',
    'Covenant Homeownership Program',
    'first time home buyer Snohomish County',
    'zero down home loan Washington',
    'Kim Pelham broker',
  ],
  authors: [{ name: 'Kim Pelham', url: 'https://thepelhamgroupnw.com/about' }],
  openGraph: {
    title: "Down payment assistance in Snohomish County: where I’d start",
    description:
      "A plain-English look at Washington’s Home Advantage, Opportunity, and Covenant programs, with questions to ask a lender about closing costs.",
    images: [
      {
        url: 'https://thepelhamgroupnw.com/images/hero-03-porch-connection.jpg',
        width: 1200,
        height: 630,
        alt: 'A front porch of a Snohomish County home',
      },
    ],
    type: 'article',
    url: 'https://thepelhamgroupnw.com/blog/down-payment-assistance-snohomish-county',
    siteName: 'The Pelham Group NW',
    locale: 'en_US',
    publishedTime: '2026-08-18T08:00:00-07:00',
    modifiedTime: '2026-08-18T08:00:00-07:00',
    authors: ['Kim Pelham'],
    section: 'Buyer Guides',
    tags: ['down payment assistance', 'first-time buyers', 'Kim Pelham'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com/blog/down-payment-assistance-snohomish-county',
  },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
