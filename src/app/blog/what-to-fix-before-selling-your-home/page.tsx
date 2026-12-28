'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';
import TextMeAsk from '@/components/TextMeAsk';

const s = {
  p: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px' } as const,
  h2: { fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 400, color: 'var(--color-forest)', margin: '48px 0 20px' } as const,
  figure: { margin: '40px 0' } as const,
  img: { width: '100%', height: 'auto', borderRadius: '4px', display: 'block' } as const,
  caption: { fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '10px' } as const,
  link: { color: 'var(--color-clay)' } as const,
  sign: { fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'var(--color-text)', lineHeight: 1.7, marginTop: '40px' } as const,
};

export default function WhatToFixBeforeSellingPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="What Should You Fix Before Selling Your Home?"
          subtitle="By Kim Pelham · December 16, 2026 · 5 min read"
          image="/images/kim-with-client-on-couch.jpg"
          imageAlt="Kim Pelham talking with a homeowner in their living room"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <p style={s.p}>
              One of the first things I encourage homeowners to do when they’re thinking about selling is to talk with me before they start spending money on their house.
            </p>
            <p style={s.p}>
              It’s easy to walk through your own home and make a long list of everything you think needs to be replaced. After all, you’re the one who has lived with that dated bathroom, scratched flooring or kitchen cabinets for years.
            </p>
            <p style={s.p}>But what bothers you about your home may not be what matters most to a buyer.</p>
            <p style={s.p}>
              The goal isn’t necessarily to make your home perfect. It’s to make thoughtful decisions about where your money is best spent.
            </p>

            <h2 style={s.h2}>Start with the things that need attention</h2>
            <p style={s.p}>Before we start talking about countertops and paint colors, I want to understand the condition of the home.</p>
            <p style={s.p}>
              Here in Snohomish County, where we get plenty of rain, things like drainage, roofing, gutters and moisture deserve particular attention.
            </p>
            <p style={s.p}>A beautiful kitchen won’t make a buyer forget about a roof that needs replacing or evidence of water damage.</p>
            <p style={s.p}>
              Depending on the home, it may make sense to bring in a qualified contractor or other professional to help us understand what we’re dealing with before deciding how to proceed.
            </p>

            <h2 style={s.h2}>Sometimes the smaller projects make the biggest difference</h2>
            <p style={s.p}>
              Fresh paint, clean windows, updated lighting and a little attention to the landscaping can change how a home feels when someone walks through the front door.
            </p>
            <p style={s.p}>
              Decluttering is another important part of preparing a home. Buyers need to be able to see the rooms, understand how the space works and imagine where their own furniture might go.
            </p>
            <p style={s.p}>That doesn’t mean you need to pack up your entire life before we get started. We can work through it together.</p>

            <h2 style={s.h2}>Should you remodel your kitchen or bathroom before selling?</h2>
            <p style={s.p}>Maybe. But I wouldn’t make that decision without looking at the bigger picture.</p>
            <p style={s.p}>
              We need to consider the condition of the home, what comparable homes are selling for, the cost of the work and how much time you have before you want to move.
            </p>
            <p style={s.p}>
              In some homes, replacing flooring or updating a bathroom may be worth considering. In others, a good cleaning, a few repairs and thoughtful staging may be a better use of your money.
            </p>
            <p style={s.p}>
              I would much rather help you make that decision early than have you spend thousands of dollars on something that may not improve your net proceeds.
            </p>

            <h2 style={s.h2}>What if you don’t have the money available for repairs?</h2>
            <p style={s.p}>This is one of the reasons I encourage people to reach out before they’re ready to list.</p>
            <p style={s.p}>
              Through my <Link href="/home-transition-team" style={s.link}>Home Transition Team</Link>, I can help coordinate the work that needs to happen before your home goes on the market.
            </p>
            <p style={s.p}>
              Depending on your circumstances and the project, there may also be options to defer eligible repair costs until closing, if needed. We would discuss the costs, terms and whether that arrangement makes sense for you before any work begins.
            </p>
            <p style={s.p}>Not every homeowner needs this kind of assistance, but it’s worth knowing that you may have options.</p>

            <h2 style={s.h2}>Don’t forget about staging</h2>
            <p style={s.p}>Once we’ve addressed the condition of the home, we can focus on how we present it.</p>
            <p style={s.p}>
              Sometimes that means working with the furniture you already have. Other times, bringing in different furniture or accessories can help show the home at its best.
            </p>
            <figure style={s.figure}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/post/17104-staged-living-2026-09.jpg" alt="A staged living room in a Bothell home Kim listed" style={s.img} />
              <figcaption style={s.caption}>A staged living room in a Bothell home I listed.</figcaption>
            </figure>
            <p style={s.p}>
              Staging, photography and the preparation that happens before listing are all connected. I want us to have a plan for those things rather than trying to figure everything out the week your home goes on the market.
            </p>

            <h2 style={s.h2}>Thinking about selling in 2027?</h2>
            <p style={s.p}>Even if you’re not planning to move until spring or summer, we can start talking now.</p>
            <p style={s.p}>
              There’s no need to make every decision at once. We can walk through your home, discuss your goals and put together a realistic plan for what needs to happen and when.
            </p>
            <p style={s.p}>And just as importantly, we can talk about what you don’t need to do.</p>
            <p style={s.p}>
              If you’re considering selling your home in Snohomish County, I’d be happy to help you <Link href="/contact" style={s.link}>get started</Link>.
            </p>

            <p style={s.sign}>
              Kim Pelham
              <br />
              Real Estate Broker | The Pelham Group NW
              <br />
              <a href="tel:4252509422" style={s.link}>425-250-9422</a>
              <br />
              Brokered by Katrina Eileen Real Estate
            </p>

            <TextMeAsk question="What should you fix before you sell?" page="what-to-fix-before-selling-your-home" />

            <h2 style={s.h2}>Related reading</h2>
            <ul style={{ ...s.p, paddingLeft: '24px' }}>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/home-repair" style={s.link}>Home repair services</Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/pre-sale-renovation-roi-snohomish-2026" style={s.link}>Should you renovate before selling your Snohomish County home?</Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/staging-beats-price-cuts" style={s.link}>A staging and pricing comparison</Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/contact" style={s.link}>Contact Kim</Link>
              </li>
            </ul>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
