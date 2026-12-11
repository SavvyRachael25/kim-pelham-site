'use client';

import editorial from "../editorial.module.css";

import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import FAQSection from '@/components/FAQSection';

export default function PotlatchBlogPost() {
  return (
    <>
      <ScrollProgress />
      <Nav />

      <main>
        {/* Hero */}
        <div style={{ position: 'relative', width: '100%', height: 'clamp(280px, 50vw, 540px)' }}>
          <Image
            src="/images/potlatch-03-sound-view.jpg"
            alt="Puget Sound view from 1406 Potlatch Beach Road, Marysville WA, sweeping water vista"
            fill
            priority
            quality={90}
            style={{ objectFit: 'cover', objectPosition: 'center 55%' }}
            sizes="100vw"
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '36px',
              left: '32px',
              right: '32px',
              maxWidth: '780px',
            }}
          >
            <div style={{ display: 'flex', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
              <span
                style={{
                  backgroundColor: '#B8845C',
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  padding: '5px 10px',
                  borderRadius: '3px',
                }}
              >
                Featured Listing
              </span>
              <span
                style={{
                  backgroundColor: 'rgba(248,245,240,0.15)',
                  color: '#F8F5F0',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  padding: '5px 10px',
                  borderRadius: '3px',
                  backdropFilter: 'blur(4px)',
                }}
              >
                Waterfront
              </span>
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.5rem, 4vw, 2.75rem)',
                fontWeight: 700,
                color: '#FFFFFF',
                margin: 0,
                lineHeight: 1.15,
                textShadow: '0 2px 8px rgba(0,0,0,0.35)',
              }}
            >A Puget Sound view from Potlatch Beach Road</h1>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.8)',
                margin: '10px 0 0 0',
              }}
            >
              Potlatch Beach Road, Marysville WA, same Sound, same sunsets, different price tag
            </p>
          </div>
        </div>

        {/* Article body */}
        <article style={{ padding: '72px 24px 80px', backgroundColor: '#FFFFFF' }}>
<div style={{ maxWidth: '760px', margin: '0 auto' }}>
<div id="tldr" className={editorial.copy}>
<p>I’d start on the deck at <a href="/properties/1406-potlatch-beach-road-marysville">1406
Potlatch Beach Road</a>. You can see west across Puget Sound, and when
the sky clears, the Olympic Mountains are right there. The photos show
the view. Standing there tells you whether it’s the view you would
actually use.</p>
<h2 id="what-was-on-the-market-that-april">What was on the market that
April</h2>
<p>This Marysville home appeared in my spring 2026 coverage at $799,900.
It was built in 1925 and has three bedrooms, about 1,662 square feet and
a 0.36-acre lot. There’s a detached garage, and the main living room
looks out toward the water. The listing describes roughly 50 feet of
high-bank waterfront.</p>
<p>High-bank means the home sits up above the shoreline. You can have a
wonderful view without having a simple way down to the beach. If taking
a kayak out or walking straight onto the sand is part of your plan, find
out what access the property actually has before you get attached to
it.</p>
<h2 id="the-questions-id-ask-on-any-waterfront-showing">The questions
I’d ask on any waterfront showing</h2>
<p>I’d want to see the property boundaries and learn what’s known about
the slope, drainage and erosion. Ask about shoreline rules, maintenance
and insurance early, and get the appropriate inspections. Any flood or
slope risk needs to be assessed for the address; the words “high-bank”
don’t answer that question.</p>
<p>And if you’ll be driving to Everett or farther south regularly, make
that drive at the time you’d normally leave. A map estimate on a quiet
afternoon won’t tell you what a workday feels like.</p>
<p>If you’re comparing a home on the water with one that has a view of
it, tell me what you picture doing there. We can narrow the search from
that, rather than paying for something you’ll hardly use.</p>
<p><em>Historical listing coverage, not a statement of current
availability or pricing. NWMLS #2504310.</em></p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/contact">Contact Kim</a><a href="/properties/1406-potlatch-beach-road-marysville">Property archive: 1406 potlatch beach road marysville</a><a href="/blog">All articles</a></nav>
</div>
</article>

        {/* FAQ Section */}
        <FAQSection title="Questions I hear" faqs={[{"question":"What would I check on a high-bank waterfront home?","answer":"Verify whether and how you can get to the water. Ask about slope conditions, setbacks, drainage, access and insurance; get qualified help with questions a tour cannot settle."}]} />

        {/* Back to blog */}
        <section style={{ padding: '56px 24px', backgroundColor: '#FFFFFF', borderTop: '1px solid #E8E3DA' }}>
          <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <Link
              href="/blog"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#2F5233',
                textDecoration: 'none',
              }}
            >
              Back to Blog
            </Link>
            <Link
              href="/properties/1406-potlatch-beach-road-marysville"
              style={{
                display: 'inline-block',
                padding: '12px 28px',
                backgroundColor: '#B8845C',
                color: '#FFFFFF',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                fontWeight: 600,
                borderRadius: '4px',
                textDecoration: 'none',
              }}
            >
              View the property archive
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
