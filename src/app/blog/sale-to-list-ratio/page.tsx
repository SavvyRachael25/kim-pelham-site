'use client';

import editorial from "../editorial.module.css";
import FAQSection from "@/components/FAQSection";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import GuideGate from '@/components/GuideGate';
import TextMeAsk from '@/components/TextMeAsk';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

export default function SaleToListRatioPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
      <InnerHero
        title="What your sale-to-list ratio can tell you, and what it can’t"
        subtitle="By Kim Pelham - January 25, 2026 - 2 min read"
        image="/images/property-01-everett-home-exterior.jpg"
        imageAlt="Sale to list ratio explained"
      />

        {/* Article Content */}
        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>If a house lists at $600,000 and closes at $613,800, it sold for
102.3% of asking. That tells you how the sale compared with the asking
price. It doesn’t tell you what the seller took home or whether a
different starting price would have changed the outcome.</p>
<h3 id="ask-which-list-price-the-report-uses">Ask which list price the
report uses</h3>
<p>The formula is the sale price divided by the list price, multiplied
by 100. Sounds simple. The wrinkle is that a house can have more than
one asking price.</p>
<p>Say it first lists at $625,000, later drops to $600,000, and sells
for $613,800. That’s 102.3% of the final asking price, but about 98.2%
of the original asking price. Same house, same sale, different
comparison. Before comparing two ratios, ask which price went into each
number.</p>
<h3 id="sales-price-also-isnt-take-home-money">Sales price also isn’t
take-home money</h3>
<p>An offer for more than asking can still include a credit to the
buyer. And you’ll have other amounts to account for, such as closing
expenses, repairs you agreed to and your mortgage payoff. I like to
compare what the offers might leave you with, alongside the financing,
conditions and dates. An estimated net sheet makes those differences
easier to see.</p>
<h3 id="use-the-ratio-to-ask-a-better-question">Use the ratio to ask a
better question</h3>
<p>If you’re interviewing agents, ask which homes their number comes
from, when they sold and whether the average is based on original or
final asking prices. Then ask to see how they’d price a home like yours.
A few nearby sales with similar features can be more useful than an
average across a whole county or years of different markets.</p>
<p>I’d rather be able to explain why your price makes sense to a buyer
than chase a particular percentage. If you’re wondering where to start,
we can look at the comparable homes together and talk about what the
numbers can and can’t tell us.</p>
<p>Always, Kim</p>
</div>
<TextMeAsk question="Would you like to talk through how I’d price your house?" page="sale-to-list-ratio" />
<GuideGate
              guide="home-sellers"
              title="The pre-listing guide, free"
              blurb="How pricing strategy really works, the 90-day timeline, and every cost in a sale with real ranges. Eight pages, designed to print."
            />
<nav aria-label="Resources and contact" className={editorial.links}><a href="/book">Book a conversation</a><a href="/blog/first-72-hours">What to do in the first 72 hours after listing</a><a href="/blog/senior-downsizing">Downsizing in Snohomish County, at Your Own Pace</a><a href="sms:+14252509422">Text Kim: 425-250-9422</a><a href="/blog">All articles</a></nav>
<FAQSection title="Questions I hear" faqs={[{"question":"Which list price should a sale-to-list ratio use?","answer":"A ratio can be based on the original or final asking price. Ask which one is used before comparing results, and look at seller credits and costs separately."}]} />
</div>
</article>
      </main>
      <Footer />
    </>
  );
}
