'use client';

import editorial from "../editorial.module.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

export default function SellingParentsHomePage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Selling a parent's home in Washington: where to start"
          subtitle="By Kim Pelham, Senior Move Specialist · June 9, 2026 · 3 min read"
          image="/images/property-01-everett-home-exterior.jpg"
          imageAlt="A family home with mature trees"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>If you’re selling a parent’s house, you can be standing in a kitchen
full of memories and still have to answer a very practical question: who
can sign? That’s the first question I’d settle, before you book a
cleanout, approve repairs or put the house on the market.</p>
<h3 id="get-the-documents-in-front-of-the-right-people">Get the
documents in front of the right people</h3>
<p>Gather what you have: the deed, trust or will if there is one, court
papers if there are any, and the mortgage or other documents affecting
title. You don’t have to interpret them yourselves. Ask an estate
attorney and the title company who can act for the property and what
paperwork they’ll need before a sale can go ahead.</p>
<p>A personal representative’s authority depends on the estate and any
court order. Washington has <a href="https://app.leg.wa.gov/RCW/default.aspx?cite=11.68.090">rules for
representatives with nonintervention powers</a>, but simply being named
in a will doesn’t tell you everything you need to know about signing. A
property titled in a trust may take a different path. Get the answer for
this property.</p>
<p>Separately, ask the estate’s tax adviser if they need an appraisal
for a particular date or other records. Federal rules for <a href="https://www.irs.gov/publications/p551">the basis of inherited
property</a> can depend on the facts. Keep closing papers and
improvement records together so you don’t have to find them again
later.</p>
<h3 id="take-care-of-the-house-before-you-take-it-apart">Take care of
the house before you take it apart</h3>
<p>Make a plan for keys, mail, heat, utilities and insurance if nobody
is living there. Then decide how the family wants to sort belongings. I
like to start with documents, photos, and the pieces people already know
they want to keep. If there are questions about who owns something or
who can give it away, stop and resolve those before arranging a
pickup.</p>
<p>You don’t have to clear every room before asking what the house could
sell for. A walk-through can help you decide where a repair, clean or
small change is worth doing and where the next owner might want to make
their own choices.</p>
<h3 id="put-the-price-and-the-work-on-the-same-page">Put the price and
the work on the same page</h3>
<p>Look at similar homes that have sold, what buyers can choose from
today, and what it would cost to get this house ready. Compare an as-is
path with a short list of repairs or updates, including the time each
one takes. A family that’s already managing a lot may prefer a simpler
plan. That’s a reasonable choice.</p>
<p>When you’re ready, I can walk the house with you and help sort what’s
urgent from what can wait. You don’t have to decide everything on the
first visit.</p>
<p>Always, Kim</p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/contact">Contact Kim</a><a href="/blog/pre-sale-renovation-roi-snohomish-2026">Should you renovate before selling?</a><a href="/blog/senior-downsizing">Downsizing in Snohomish County, at Your Own Pace</a><a href="/blog/senior-move-specialist-snohomish-county">What to Ask a Senior Move Specialist in Snohomish County</a><a href="/blog/how-much-is-my-home-worth-snohomish-county">How Much Is My Snohomish County Home Worth?</a><a href="/blog">All articles</a></nav>
</div>
</article>
      </main>
      <Footer />
    </>
  );
}
