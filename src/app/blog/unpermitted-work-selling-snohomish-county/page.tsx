'use client';

import editorial from "../editorial.module.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';
import FAQSection from '@/components/FAQSection';

export default function UnpermittedWorkPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Found a remodel with no permit record? Start here before you sell"
          subtitle="By Kim Pelham · August 18, 2026 · 2 min read"
          image="/images/hero-02-warm-kitchen.jpg"
          imageAlt="A remodeled kitchen in a Snohomish County home"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>The finished basement looks like it’s been there for years. Then you
start gathering paperwork to sell and can’t find a permit. I’d pause
before calling it either harmless or a disaster. First find out what
work was done, what records exist, and who can answer for that
address.</p>
<h3 id="start-with-the-jurisdiction-not-a-guess">Start with the
jurisdiction, not a guess</h3>
<p>A Snohomish County mailing address doesn’t always mean the county
issued the permit. Find out whether the property is inside a city or in
unincorporated county. Ask the appropriate building department how to
look up records for the address and what was required for the type of
work involved.</p>
<p>The absence of a record in an online search isn’t the same thing as a
determination that work was unpermitted. Old records can be incomplete.
Find the contractor invoice, drawings or any inspection records you
have. If you’re unsure about wiring, plumbing, exits or structural work,
have the right professional take a look. Those are questions about
safety as well as the sale.</p>
<h3 id="be-precise-about-what-you-know">Be precise about what you
know</h3>
<p>Talk to your broker about the seller disclosure form and what applies
to your sale. Washington’s <a href="https://app.leg.wa.gov/rcw/default.aspx?cite=64.06.020">seller
disclosure statute</a> sets out the form and its questions, including
permit-related information. Answer based on what you actually know. If
the facts or the obligation are unclear, get legal advice rather than
guessing.</p>
<p>I’d also want the listing to say what we can support. A finished room
can be useful without automatically being advertised as a bedroom or
counted as permitted finished area. Check records and the applicable
listing requirements before using those descriptions.</p>
<h3 id="compare-the-paths-before-you-spend">Compare the paths before you
spend</h3>
<p>Depending on the facts, you might get more information and sell with
the appropriate disclosures, ask the department whether there is a route
to approval, or repair or remove work that creates a problem. Which path
makes sense depends on safety, cost, time and what the building
department says. An application isn’t a guarantee of approval.</p>
<p>If this turns up as you’re getting ready to list, send me what you
have. We can start by separating the things we can document from the
things that need an answer from somebody else.</p>
<p>Always, Kim</p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/home-transition-team">Home Transition Team</a><a href="/sellers">Working with sellers</a><a href="/blog/staging-occupied-homes-nine-years">What Nine Years of Staging Lived-In Homes Taught Me</a><a href="tel:+14252509422">Call Kim: 425-250-9422</a><a href="/blog">All articles</a></nav>
</div>
</article>

        <FAQSection title="Questions I hear" faqs={[{"question":"Does missing permit paperwork mean my house can’t be sold?","answer":"Not necessarily. Check with the building office for the property address and ask a qualified professional how the issue may affect disclosures, financing and the sale."}]} />
      </main>
      <Footer />
    </>
  );
}
