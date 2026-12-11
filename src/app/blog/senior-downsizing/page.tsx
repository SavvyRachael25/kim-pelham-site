'use client';

import editorial from "../editorial.module.css";
import FAQSection from "@/components/FAQSection";
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

export default function SeniorDownsizingPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
      <InnerHero
        title="Downsizing in Snohomish County, at Your Own Pace"
        subtitle="By Kim Pelham - February 28, 2026 - 2 min read"
        image="/images/kim-with-door-cropped.jpg"
        imageAlt="Senior downsizing guide"
      />

        {/* Article Content */}
        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
<div style={{ maxWidth: '800px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>If you’re wondering whether it’s time to downsize, you don’t have to
answer that before we talk. The first thing I’d ask is what you want
daily life to look like. Maybe you want fewer stairs, a yard you can
keep up with, or to spend less of the week driving. Maybe some changes
at the house you already own would do the job. It’s worth considering
both.</p>
<h2 id="look-at-the-next-place-before-deciding-what-goes">Look at the
next place before deciding what goes</h2>
<p>If you’re looking at a smaller house, condo or apartment, walk
through it with a tape measure. Check the route from parking to the
front door. See whether the furniture you want fits, whether the laundry
is easy to use, and how far you’d have to go for the things you need
regularly.</p>
<p>Compare real monthly costs, not just the asking prices. A smaller
place might have association dues or fees you don’t pay now. On the sale
side, ask for an estimate of what you’d keep after any mortgage payoff,
repairs, fees and moving costs. A tax adviser can help you compare your
own situation before you make plans with the proceeds.</p>
<h2 id="start-sorting-with-a-small-decision">Start sorting with a small
decision</h2>
<p>You don’t need to begin with the boxes that hold the family photos.
Try one drawer you rarely open. Set aside things you want to keep,
things to offer to someone else and things you’re ready to let go of.
Give yourself a separate place for “not today.”</p>
<p>If your family wants to help, agree on what help looks like. One
person can measure furniture. Another can arrange a donation pickup. You
get to decide which things leave the house.</p>
<h2 id="build-the-sale-around-the-move">Build the sale around the
move</h2>
<p>Some people need to move first; others want to know what the home
will sell for before choosing what’s next. I’ll help think through both
timelines. We can talk about how much preparation makes sense, who can
help with it and when you need decisions in writing. If an estate or
power of attorney is involved, talk with escrow and the appropriate
attorney early.</p>
<p>If you’re not ready to put a sign in the yard, that’s fine. Start
with a conversation about what would make the next year a little
easier.</p>
<p>Review only: removed unsupported equity and resale claims. Keep
current booking and resources links and confirm service terms.</p>
<hr />
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/contact">Contact Kim</a><a href="/blog/first-72-hours">What to do in the first 72 hours after listing</a><a href="/blog/staging-psychology">Help buyers picture themselves in your home</a><a href="/blog">All articles</a></nav>
<FAQSection title="Questions I hear" faqs={[{"question":"Where should I start if I’m thinking about downsizing?","answer":"First work out what you need from the next home. Then sort what needs to move with you, and choose one room or category to start."}]} />
</div>
</article>
      </main>
      <Footer />
    </>
  );
}
