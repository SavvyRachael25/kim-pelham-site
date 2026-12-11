'use client';

import editorial from "../editorial.module.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import GuideGate from '@/components/GuideGate';
import TextMeAsk from '@/components/TextMeAsk';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';
import FAQSection from '@/components/FAQSection';

export default function QuestionsListingAgentPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Eight Questions I'd Ask Before Hiring a Listing Agent"
          subtitle="By Kim Pelham · August 18, 2026 · 2 min read"
          image="/images/kim-with-client-on-couch.jpg"
          imageAlt="Kim Pelham talking with a client at home"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>If you’re interviewing a few agents, take the same questions to each
meeting. Write down the answers before you forget who said what. The
biggest number on the page isn’t always the answer you’ll be glad you
chose.</p>
<ol>
<li><strong>How do you measure your results?</strong> If you’re shown an
average sale-to-list ratio, ask which sales and time period it covers,
and whether it uses the original or final asking price. Then ask what
those sales actually have in common with yours.</li>
<li><strong>Who stages the house and what will I pay?</strong> Ask what
happens if you still live there, how much of your furniture stays, and
whether the quote includes delivery, removal and rental extensions. I
work around occupied homes and tell you what needs to go before I bring
anything in.</li>
<li><strong>Who coordinates repairs and when are bills due?</strong> Get
names, written estimates and payment terms. If payment at closing is
offered, find out who owes what if the closing moves or doesn’t
happen.</li>
<li><strong>How will you help me compare offers?</strong> Ask for a
side-by-side view of price, credits, financing, inspection terms and
dates. I’d ask how the agent handles personal letters and follows
brokerage fair-housing procedures. A personal appeal isn’t a substitute
for evaluating the offer.</li>
<li><strong>How much of your time will I have?</strong> Ask who handles
questions or a deadline when your agent is tied up with another client.
Find out who’s doing the work as well as who signs the agreement.</li>
<li><strong>How will you price it, and when will we review that
price?</strong> Ask to see nearby closed sales and competing listings.
Pick a time to review showing activity and feedback instead of promising
to wait or cut the price before you’ve seen what happens.</li>
<li><strong>What does the marketing include?</strong> Ask to see a past
listing as it appeared to a buyer: the photos, property page, listing
description and any other pieces they’ve promised.</li>
<li><strong>Who do I call when I need an answer?</strong> Ask who
answers, what backup looks like and how the agent will keep you
updated.</li>
</ol>
<p>A good interview should leave you knowing what happens the week
before photos, the day offers come in and the moment something doesn’t
go to plan. You can ask me all eight.</p>
<p>Review only: verify brokerage policy, historical comparison, as-of
capacity and vendor/payment arrangements before restoring specific
claims.</p>
<hr />
</div>
<TextMeAsk question="Want my answers about your house, not in general?" page="questions-to-ask-listing-agent-snohomish" />
<GuideGate

              guide="home-sellers"

              title="The pre-listing guide, free"

              blurb="The answers behind the questions: how I price, what happens in the 90 days before we list, and every line item in a sale with real ranges. Eight pages."

            />
<nav aria-label="Resources and contact" className={editorial.links}><a href="/sellers">Working with sellers</a><a href="/blog/snohomish-county-inventory-jump-august-2026">Snohomish County had about a third more homes for sale in July</a><a href="/blog/mukilteo-full-price-sale-cooling-market">How we sold a Mukilteo home for its full list price</a><a href="tel:+14252509422">Call Kim: 425-250-9422</a><a href="/blog">All articles</a></nav>
</div>
</article>

        <FAQSection title="Questions I hear" faqs={[{"question":"What should I ask before hiring a listing agent?","answer":"Ask how the agent would price your home, what prep and marketing are included, who does the work, how offers are compared and who answers your questions. Get the terms in writing."}]} />
      </main>
      <Footer />
    </>
  );
}
