import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import CurrentlyLine from '@/components/CurrentlyLine';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import StatsStrip from '@/components/StatsStrip';
import SocialProof from '@/components/SocialProof';
import GoogleReviews from '@/components/GoogleReviews';
import RevealSection from '@/components/RevealSection';
import About from '@/components/About';
import NoteFromKim from '@/components/NoteFromKim';
import Services from '@/components/Services';
import Properties from '@/components/Properties';
import LifeGallery from '@/components/LifeGallery';
import NeighborhoodsPinboard from '@/components/NeighborhoodsPinboard';
import LocalPicks from '@/components/LocalPicks';
import BlogPreview from '@/components/BlogPreview';
import ContactCTA from '@/components/ContactCTA';
import FAQSection from '@/components/FAQSection';
import FeaturedBlogBanner from '@/components/FeaturedBlogBanner';
import AccoladesStrip from '@/components/AccoladesStrip';
import TextMeAsk from '@/components/TextMeAsk';

export const metadata = {
  title: 'Kim Pelham · The Realtor Next Door | Snohomish County',
  description: 'Your neighbor in real estate. 14 years helping families buy and sell in Snohomish County. I answer my own phone, stage with my own hands, and fight for every dollar.',
  openGraph: {
    title: 'Kim Pelham · The Realtor Next Door',
    description: '14 years in real estate, a Snohomish County broker since 2015. I answer my own phone, stage with my own hands, and fight for every dollar. The Pelham Group NW.',
    images: [{ url: '/images/kim-by-water.jpg', width: 1024, height: 683 }],
    type: 'website',
    url: 'https://thepelhamgroupnw.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kim Pelham · The Realtor Next Door',
    description: '14 years in real estate, a Snohomish County broker since 2015. I answer my own phone, stage with my own hands, and fight for every dollar.',
    images: ['/images/kim-by-water.jpg'],
  },
  alternates: {
    canonical: 'https://thepelhamgroupnw.com',
  },
};

export default function Home() {
  return (
    <main>
      <Nav />
      <AccoladesStrip />
      <CurrentlyLine />
      <Hero />
      <section style={{ background: '#fff', padding: '48px 24px 8px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <TextMeAsk question="What would I fix, skip, and list your house at?" page="home" />
        </div>
      </section>
      <FeaturedBlogBanner />
      <Marquee />
      <StatsStrip />
      <SocialProof />
      <GoogleReviews />
      <About />
      <NoteFromKim />
      <Services />
      <Properties />
      <LifeGallery />
      <NeighborhoodsPinboard />
      <LocalPicks />
      <BlogPreview />
      <FAQSection
        title="What people ask before they call me"
        backgroundColor="#F8F5F0"
        faqs={[
          {
            question: "Who is Kim Pelham?",
            answer:
              "I’m a real estate broker in Everett, Washington. My practice, The Pelham Group NW, is brokered by Katrina Eileen Real Estate. I help people buy, sell and get a home ready to list.",
          },
          {
            question: "How would you price my home?",
            answer:
              "I’ll show you what similar homes sold for and what buyers can choose from today. Then we’ll talk about how your home’s condition, location and timing affect the price.",
          },
          {
            question: "Will I work directly with Kim?",
            answer:
              "Yes. Tell me what you’re looking for and when you need to move. I’ll tell you plainly whether I have room to help and what working together would look like.",
          },
          {
            question: 'What areas does The Pelham Group NW serve?',
            answer:
              'The Pelham Group NW serves Snohomish County primarily, including Everett, Bothell, Mill Creek, Snohomish, Lake Stevens, Marysville, and Mukilteo, plus parts of King, Pierce, and Skagit Counties. The office is at 3201 Smith Ave, Ste 406, Everett, WA 98201. Service area details and the Google Business Profile are at https://www.google.com/search?q=The+Pelham+Group+NW+Everett+WA.',
          },
          {
            question: "What do you help with before a listing?",
            answer:
              "We start with price, timing and condition. If repairs, staging or listing photos make sense, we’ll agree on the work, who handles it and what it costs before anything starts.",
          },
          {
            question: "Do you help people downsize or sell a family home?",
            answer:
              "Yes. I can help with the real estate side, including preparing the home, planning the timeline and keeping the people you choose informed.",
          },
          {
            question: "Can repair charges be paid at closing?",
            answer:
              "Sometimes, for eligible pre-sale work tied to a listing. Ask what’s covered, who invoices you, and what you’ll owe if closing is delayed or the sale doesn’t go through.",
          },
        ]}
      />
      <ContactCTA />
      <Footer />
      <ScrollProgress />
    </main>
  );
}
