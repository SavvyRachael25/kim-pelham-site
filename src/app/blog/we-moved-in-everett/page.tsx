'use client';

import editorial from "../editorial.module.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

export default function WeMovedPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="We Moved: A Note From Our Everett Office"
          subtitle="By Kim Pelham · June 12, 2026 · 2 min read"
          image="/images/hero-02-warm-kitchen.jpg"
          imageAlt="A warm interior, soft light through a window."
        />

        <article style={{ padding: '72px 20px 96px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '720px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>Brien and I finally got the keys to the new Everett office in June.
We’d been waiting on the lease for weeks. Then all of a sudden we had a
room full of boxes and somewhere to put them.</p>
<h2 id="the-window">The window</h2>
<p>There’s a window that looks out at the mountains. I keep stopping in
front of it with my coffee until the coffee’s cold. You can live here
for years and still have a morning when you look up and think, right,
these are the mountains I get to see from work.</p>
<h2 id="what-made-it-into-the-boxes">What made it into the boxes</h2>
<p>Mostly it was more paper than I thought I had. But I also found the
notes I’ve saved from people I’ve helped. One family sent a card when
their daughter went off to college from the house we’d helped them buy.
Another seller remembered that we took the time to listen. Those notes
came along. I couldn’t see leaving them in a drawer.</p>
<p>Moving is humbling even when you help people do it for a living.
There’s always one more box, and you’re never quite sure which one has
the thing you need.</p>
<h2 id="same-work-new-room">Same work, new room</h2>
<p>The phone and email didn’t change. Neither did the way we work. I’ll
still walk through the house with you, talk about what’s worth fixing
and tell you what I’d leave alone. If we were a little slow getting back
to you that week, thank you for bearing with us.</p>
<p>If you want another moving story, here’s <a href="/case-study/concierge-condo">the condo we got ready to list while
the owners were across the country</a>. It’s a good example of what can
be done when you can’t be at the house yourself.</p>
<p>Always, Kim</p>
<p>Review only: verify exact office street address before adding one;
omit the original time-sensitive “on the market right now” and confirm
case study link. Keep the published June date.</p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/case-study/concierge-condo">Condo case study</a><a href="tel:+14252509422">Call Kim: 425-250-9422</a><a href="/blog">All articles</a></nav>
</div>
</article>

      </main>
      <Footer />
    </>
  );
}
