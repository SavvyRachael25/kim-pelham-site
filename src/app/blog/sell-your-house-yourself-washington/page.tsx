'use client';

import editorial from "../editorial.module.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';
import TextMeAsk from '@/components/TextMeAsk';
import GuideGate from '@/components/GuideGate';

export default function SellYourHouseYourselfPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Can you sell your own house in Washington? Here's what I'd compare"
          subtitle="By Kim Pelham · September 29, 2026 · 2 min read"
          image="/images/kim-with-client-on-couch.jpg"
          imageAlt="Kim Pelham talking with a client at home"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>Selling your own house is possible. Before you decide, I’d ask one
question: Do you already have a buyer, or do you still need to find one?
Those are two very different jobs.</p>
<h3 id="if-you-have-a-buyer-start-with-the-agreement">If you have a
buyer, start with the agreement</h3>
<p>Maybe the person next door wants the house, or someone you know has
already asked about it. You may not need a full marketing plan. But you
still need a way to put the price, dates and conditions in writing,
decide how to handle inspections, and get the right paperwork to title
and escrow.</p>
<p>Talk with a Washington real estate attorney or ask a broker whether
they offer a limited scope. Get clear in writing about who represents
whom, what’s included, and who will be responsible for deadlines.
Washington has <a href="https://app.leg.wa.gov/rcw/default.aspx?cite=64.06.020">seller
disclosure requirements</a> for many residential sales; check which
rules and exceptions apply to yours.</p>
<h3 id="if-you-need-to-find-a-buyer-price-out-the-whole-job">If you need
to find a buyer, price out the whole job</h3>
<p>Make a list of what you would need to do: research comparable sales,
get the house ready, take photos, choose how to advertise, take calls,
arrange tours and compare offers. If you work during the day, ask
yourself who will handle requests when you aren’t available. If you’re
living in the house, have a plan for access and for keeping the things
you value secure.</p>
<p>Listing the house yourself on a website is one part of that plan.
Before paying for a service, ask where the listing will appear, who gets
the inquiries, and how you would correct the details or change the
price.</p>
<h3 id="compare-the-likely-net">Compare the likely net</h3>
<p>Compensation is negotiable and isn’t set by law. <a href="https://www.nar.realtor/the-facts/consumer-guide-offers-of-compensation">NAR’s
consumer guide</a> explains how offers of compensation can work. Compare
the actual arrangements on the table, not a percentage somebody told you
to assume. On each plan, write down your likely sale price, the costs
you expect to pay, and how much time and work you’ll take on. Separate
expenses you know from estimates that could change.</p>
<p>If you’re deciding between doing it yourself, asking for limited help
or having a broker handle the whole sale, start by comparing those three
lists. I’m happy to help you think through what each would look like for
your house.</p>
<p>Always, Kim</p>
</div>
<GuideGate
              guide="fsbo"
              title="Take the whole thing with you"
              blurb="A printable starting point for thinking through the steps and paperwork. Confirm any fees and terms in writing."
            />
<TextMeAsk
              question="Thinking about selling it yourself?"
              page="sell-your-house-yourself-washington"
            />
<nav aria-label="Resources and contact" className={editorial.links}><a href="/blog/first-72-hours">What to do in the first 72 hours after listing</a><a href="tel:+14252509422">Call Kim: 425-250-9422</a><a href="/blog">All articles</a></nav>
</div>
</article>
      </main>
      <Footer />
    </>
  );
}
