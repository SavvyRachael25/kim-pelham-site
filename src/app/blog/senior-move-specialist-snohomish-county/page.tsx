'use client';

import editorial from "../editorial.module.css";
import FAQSection from "@/components/FAQSection";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

export default function SresRealtorSnohomishCountyPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="What to Ask a Senior Move Specialist in Snohomish County"
          subtitle="By Kim Pelham - April 2026 - 2 min read"
          image="/images/kim-with-door-cropped.jpg"
          imageAlt="Kim Pelham helping seniors downsize in Snohomish County"
        />

        {/* Article Content */}
        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>You may be helping a parent move from a house they’ve had for
decades. Or you may be looking at the stairs in your own house and
wondering what the next few years will look like. Either way, I’d want
you to know who will help with the move, not just who will put the house
on the market.</p>
<h2 id="ask-what-they-actually-do">Ask what they actually do</h2>
<p>A late-life move can mean looking at the next home, sorting things
nobody is ready to give away, finding a mover and deciding what the
house needs before photos. Ask who handles each part. In the next place,
check the route from parking to the door, thresholds, laundry and the
room a favorite piece of furniture needs.</p>
<p>Ask how the broker works with estate sale companies, donation pickup
and move managers. Get clear on who hires each provider, who pays them
and what you’re expected to handle yourself. If family members live in
different places, agree on who receives updates and who has authority to
make decisions.</p>
<h2 id="ask-about-training-and-who-handles-the-tricky-questions">Ask
about training and who handles the tricky questions</h2>
<p>I work with people on later-life moves, but I don’t hold the <a href="https://www.nar.realtor/education/designations-and-certifications/seniors-real-estate-specialist-sres">Seniors
Real Estate Specialist® designation</a>. Ask any broker what
designations they actually hold and what experience they bring. Ask for
examples of how they’ve handled a long-distance family, a delayed move
or a house that needs a lot of sorting.</p>
<p>A broker can help you plan a sale. For questions about authority to
sign or an estate, bring in the appropriate attorney and escrow. If
there’s a reverse mortgage, contact the servicer for a written payoff
and ask how the proposed move affects the loan. The <a href="https://www.consumerfinance.gov/ask-cfpb/what-happens-if-i-have-reverse-mortgage-and-i-want-sell-my-home-en-2095/">CFPB’s
reverse mortgage guidance</a> is a place to start, not a substitute for
your loan terms or individual advice.</p>
<h2 id="make-the-first-meeting-about-your-timeline">Make the first
meeting about your timeline</h2>
<p>I’d talk about what needs to happen first, what can wait and which
decisions you want to keep in your hands. There isn’t a required order.
You don’t owe anyone a listing appointment because you asked what your
options are.</p>
<p>Review only: confirm Kim’s stated non-credential and marketing title
with brokerage before publishing; removed historical volume and equity
assertions. No age-neighborhood steering.</p>
<hr />
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/contact">Contact Kim</a><a href="/blog/senior-downsizing">Downsizing in Snohomish County, at Your Own Pace</a><a href="/blog/first-72-hours">What to do in the first 72 hours after listing</a><a href="/blog">All articles</a></nav>
<FAQSection title="Questions I hear" faqs={[{"question":"What should I ask a broker about a senior move?","answer":"Ask what they coordinate directly, what outside help you may need, who approves costs, and how they will keep your family updated."}]} />
</div>
</article>
      </main>
      <Footer />
    </>
  );
}
