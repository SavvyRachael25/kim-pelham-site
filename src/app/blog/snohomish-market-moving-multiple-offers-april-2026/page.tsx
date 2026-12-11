'use client';

import editorial from "../editorial.module.css";

import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import FAQSection from '@/components/FAQSection';

export default function PelhamPostAprilWeek4() {
  const h2Style = {
    fontFamily: 'var(--font-heading)',
    fontSize: '1.65rem',
    color: '#1C1917',
    marginTop: '48px',
    marginBottom: '16px',
    lineHeight: 1.2,
    scrollMarginTop: '100px',
  } as const;

  const pStyle = { marginBottom: '20px' } as const;

  return (
    <>
      <ScrollProgress />
      <Nav />

      <main>
        {/* Hero */}
        <div style={{ position: 'relative', width: '100%', height: 'clamp(280px, 50vw, 540px)' }}>
          <Image
            src="/images/potlatch-brien-sunset-golden.jpg"
            alt="Golden sunset over Puget Sound from 1406 Potlatch Beach Road, Marysville WA, April 2026"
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
              background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.25) 55%, transparent 100%)',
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
                The Pelham Post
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
                Market Read · April 24, 2026
              </span>
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.5rem, 4vw, 2.75rem)',
                color: '#FFFFFF',
                margin: 0,
                lineHeight: 1.15,
                textShadow: '0 2px 16px rgba(0,0,0,0.55)',
              }}
            >Snohomish County in April 2026: A slower market can still move</h1>
          </div>
        </div>

        {/* Article body */}
        <article
          style={{
            maxWidth: '780px',
            margin: '0 auto',
            padding: 'clamp(32px, 5vw, 64px) clamp(20px, 5vw, 32px)',
            fontFamily: 'var(--font-body)',
            color: '#2A2724',
            lineHeight: 1.8,
            fontSize: '1.05rem',
          }}
        >
<div>
<div id="tldr" className={editorial.copy}>
<p>The spring market felt slower than the year before, but that wasn’t
the whole story. The week I wrote this, I put a listing on the market on
Monday and it already had multiple offers. When the numbers fit the
house, buyers were still paying attention.</p>
<h2 id="what-the-march-report-said">What the March report said</h2>
<p>In its <a href="https://www.nwmls.com/market-snapshot-march-2026/">March 2026
snapshot</a>, NWMLS reported Snohomish County active listings up 51.8%
from March 2025. At March’s sales pace, Snohomish County had 2.04 months
of supply, the second lowest among the counties in the NWMLS report. The
median sale price was $738,000 in Snohomish County and $859,618 in King
County. More homes to look at didn’t mean Snohomish buyers suddenly had
months to make up their minds about a particular listing.</p>
<h2 id="where-the-asking-price-made-a-difference">Where the asking price
made a difference</h2>
<h2 id="out-and-about-that-week">Out and about that week</h2>
<ul>
<li><a href="/blog/potlatch-beach-road-marysville-waterfront">1406
Potlatch Beach Road in Marysville</a> was featured at $799,900. The
photo from the deck in my spring post was taken on a phone. If you’re
comparing waterfront places, find out whether you can get down to the
shore as well as what you can see from the house.</li>
<li>I had a Saturday, April 25 open house at 1914 122nd Place SE in
Everett, by Silver Lake. It was listed at $750,000 at the time. My
advice before the tour was to walk the block first. I’d still give that
advice on a showing today.</li>
<li>My local pick that week was <a href="https://jandlbbqsnohomish.com/">J&amp;L Barbecue</a>. Check their
site before you head over.</li>
</ul>
<p>If you’re wondering how this applies to your house, let’s pull a few
real comparisons. A market headline can tell us things slowed down; it
can’t tell us what happened on your street.</p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/properties/1406-potlatch-beach-road-marysville">Property archive: 1406 potlatch beach road marysville</a><a href="tel:+14252509422">Call Kim: 425-250-9422</a><a href="/blog">All articles</a></nav>
</div>
</article>

        {/* FAQ, AEO gold */}
        <section id="faq">
          <FAQSection title="Questions I hear" faqs={[{"question":"Can a home still attract several offers when more homes are listed?","answer":"Yes, but it depends on the home, the competing choices and how the price compares. The March 2026 countywide numbers were a snapshot, not a prediction for an individual property."}]} />
        </section>
      </main>

      <Footer />
    </>
  );
}
