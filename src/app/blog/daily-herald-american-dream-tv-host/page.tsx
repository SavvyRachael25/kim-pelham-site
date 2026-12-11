'use client';

import editorial from "../editorial.module.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

export default function DailyHeraldADTVPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="The Daily Herald wrote about my new Snohomish County show"
          subtitle="By Kim Pelham · September 19, 2026 · 2 min read"
          image="/images/kim-by-water.jpg"
          imageAlt="Kim Pelham on the waterfront in Everett"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>Hi! <a href="https://www.heraldnet.com/2026/09/19/everett-based-broker-to-host-tv-show-about-snoco/">Jenna
Millikan wrote about my new role in The Daily Herald</a>, and it was
pretty fun to see it in print. I’m hosting Snohomish County segments for
<a href="/adtv">The American Dream TV</a>.
Each one is short, so I get to spend the time on the good part: meeting
the people who make a place worth knowing.</p>
<p>When I shared the news in September, the plan was to start filming in
October with <a href="https://100womensnohomish.com/">100+ Women Who
Care About Snohomish County</a>. The idea is simple: everyone brings
$100, local nonprofits tell the room what they do, and the group votes
on where the money goes. I wanted to show what neighbors can do when
they all put something in.</p>
<p>I drive all over the county for work, but that doesn’t mean I know
every good story. If there’s a small business you always take visitors
to, a nonprofit quietly doing good work, or a house with a story worth
hearing, <a href="/adtv">tell me about it
here</a>.</p>
<p>Talk soon,<br />
Kim</p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/adtv">Local stories on The American Dream TV</a><a href="/media">Press and media</a><a href="/blog">All articles</a></nav>
</div>
</article>
      </main>
      <Footer />
    </>
  );
}
