'use client';

import editorial from "../editorial.module.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';
import FAQSection from '@/components/FAQSection';

export default function BuyerLoveLettersPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="What I look at when a seller gets more than one offer"
          subtitle="By Kim Pelham · August 18, 2026 · 2 min read"
          image="/images/kim-with-laptop.jpg"
          imageAlt="Broker Kim Pelham reviewing offers on a laptop"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>When two offers come in, I want you to be able to see the differences
without flipping between two stacks of paper. Price, financing,
inspection terms, timing and what you might take home all belong on the
same page. A personal note or family photo doesn’t tell us any of those
things.</p>
<h3 id="start-with-what-the-offer-says">Start with what the offer
says</h3>
<p>A higher price can be a good thing, but see what comes with it. Is
the buyer asking you to pay part of their closing costs? Is their
closing date realistic for you? Are they asking for an inspection period
or making the offer depend on the sale of another home? Those are
details you can weigh against one another.</p>
<p>I’d also write down what matters to you before we compare offers. If
you need time to move, say so. If a particular closing date would make
the next purchase easier, put that on the list. A checklist helps you
make the same comparison even when an offer comes in late.</p>
<h3 id="why-the-letter-can-be-a-problem">Why the letter can be a
problem</h3>
<p>Buyers sometimes send a note to explain why they love a home. That’s
understandable. A note or photo can also disclose things about a buyer
that shouldn’t be part of a housing decision. <a href="https://www.hum.wa.gov/fair-housing">Washington’s Human Rights
Commission</a> explains state fair housing protections. <a href="https://www.nar.realtor/news/broker-news/network/how-to-handle-buyer-love-letters">NAR’s
guidance on buyer letters</a> covers the risks of bringing them into the
decision.</p>
<p>If a note comes in, I’d check the brokerage’s procedures and
applicable obligations rather than make up a rule on the spot. For the
seller’s decision, I’d bring the conversation back to the written terms.
If an offer includes a relevant question about timing, financing or a
feature of the property, we can discuss that through the agent.</p>
<h3 id="pick-the-offer-you-can-explain-on-its-terms">Pick the offer you
can explain on its terms</h3>
<p>Line up the numbers, deadlines and conditions. Ask what could change
the estimated net, and what happens if the proposed dates slip. Then
choose the terms that work for your situation.</p>
<p>If you’re getting ready to sell and wondering how a multiple-offer
night actually works, I’m happy to show you what I’d put on that
comparison sheet before you’re sitting there with a deadline.</p>
<p>Always, Kim</p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/sellers">Working with sellers</a><a href="/blog/questions-to-ask-listing-agent-snohomish">Eight Questions I'd Ask Before Hiring a Listing Agent</a><a href="/blog/mukilteo-full-price-sale-cooling-market">How we sold a Mukilteo home for its full list price</a><a href="tel:+14252509422">Call Kim: 425-250-9422</a><a href="/blog">All articles</a></nav>
</div>
</article>

        <FAQSection title="Questions I hear" faqs={[{"question":"What should I compare when I receive multiple offers?","answer":"Compare price, seller credits, financing, dates and contingencies on the same worksheet. Check with your broker about how offers and related material must be handled."}]} />
      </main>
      <Footer />
    </>
  );
}
