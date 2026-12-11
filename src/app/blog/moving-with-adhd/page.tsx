'use client';

import editorial from "../editorial.module.css";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

export default function MovingWithAdhdPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Moving with ADHD: Make the first few days easier on yourself"
          subtitle="By Kim Pelham, with ADHD coach Stephanie Galindo · July 3, 2026 · 2 min read"
          image="/images/hero-03-porch-connection.jpg"
          imageAlt="Two neighbors talking on a front porch in warm light."
        />

        <article style={{ padding: '72px 20px 96px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '720px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>The coffee’s packed, the phone charger is in a box you can’t find,
and you still have to decide what to do with everything in the hall
closet. Moving asks you to make a lot of little decisions all at once.
For the first Community Spotlight, I asked ADHD coach Stephanie Galindo,
who I met through a local women’s networking group, what she’d do to
make it easier.</p>
<h2 id="start-with-what-you-reach-for-every-day">Start with what you
reach for every day</h2>
<p>Stephanie helped me put words to something I see on moves. At your
old place, you knew which drawer had the scissors and where you dropped
the keys. At the new place, all those small decisions are waiting for
you again. It can take a while for the new house to feel familiar.</p>
<p>If I were packing for that first night, I’d set aside a bag or box
for a change of clothes, the charger, toilet paper and whatever I use to
make coffee. Put it somewhere you’ll find it without having to open five
other boxes. At the new house, pick a spot for your keys before you
worry about where the pictures go.</p>
<h2 id="ask-someone-to-sit-with-you-while-you-get-started">Ask someone
to sit with you while you get started</h2>
<p>Stephanie called this body doubling. In plain English, it’s asking
someone to keep you company while you do something hard to start. They
don’t have to take over the job. They can sit at the kitchen table while
you sort a drawer or stay on a video call while you pack the first box.
Try it on one job rather than handing either of you the whole house.</p>
<p>I liked that she made room for people to get stuck without feeling
bad about it. If you’ve been staring at the same closet for a week,
asking someone to help you get through one shelf is a perfectly good
start.</p>
<h2 id="hand-off-what-you-dont-have-to-do-yourself">Hand off what you
don’t have to do yourself</h2>
<p>That’s one reason we built the <a href="/home-transition-team">Home Transition
Team</a>. Sorting, repairs, moving and getting a home ready to sell can
all pile up at once. Start by deciding what you’d like to do yourself
and where another set of hands would make the biggest difference.</p>
<p>You can find more about Stephanie’s coaching and resources at <a href="https://adhdwithstephanie.com/">ADHD With Stephanie</a>. These are
practical moving ideas, not medical advice; there’s no one right
schedule for settling into a new place.</p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/home-transition-team">Home Transition Team</a><a href="tel:+14252509422">Call Kim: 425-250-9422</a><a href="/blog">All articles</a></nav>
</div>
</article>

      </main>
      <Footer />
    </>
  );
}
