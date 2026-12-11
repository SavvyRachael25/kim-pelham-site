'use client';

import editorial from "../editorial.module.css";

import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import FAQSection from '@/components/FAQSection';

export default function SnohomishMarketMay2026() {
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

  const linkStyle = {
    color: '#B8845C',
    textDecoration: 'underline',
  } as const;

  return (
    <>
      <ScrollProgress />
      <Nav />

      <main>
        {/* Hero */}
        <div style={{ position: 'relative', width: '100%', height: 'clamp(280px, 50vw, 540px)' }}>
          <Image
            src="/images/potlatch-brien-sunset-golden.jpg"
            alt="Puget Sound sunset over Snohomish County waterfront, May 2026 market update"
            fill
            priority
            quality={70}
            style={{ objectFit: 'cover', objectPosition: 'center 55%' }}
            sizes="(max-width: 640px) 768px, (max-width: 1024px) 1024px, 1600px"
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.25) 55%, transparent 100%)',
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
                Market Read · May 15, 2026
              </span>
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                color: '#FFFFFF',
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                lineHeight: 1.15,
                margin: 0,
                textShadow: '0 2px 8px rgba(0,0,0,0.4)',
              }}
            >Snohomish County in May 2026: More choices, fewer shortcuts</h1>
          </div>
        </div>

        {/* Article body */}
        <article
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            padding: '56px 24px 80px',
            fontFamily: 'var(--font-body)',
            fontSize: '1.0625rem',
            lineHeight: 1.75,
            color: '#3F3A36',
          }}
        >
<div>
<div id="tldr" className={editorial.copy}>
<p>The spring 2026 number I kept coming back to was how many more homes
buyers could see. <a href="https://www.nwmls.com/market-snapshot-april-2026/">NWMLS’s April
report</a> put active Snohomish County listings about 58% above April
2025. The <a href="https://www.nwmls.com/wp-content/uploads/2026/05/Recaps-April2026.pdf#page=1">county
recap</a> reported 2.92 months of supply and a $750,000 median for
residential homes and condos that closed. That was a look at April from
May, not a forecast for the rest of the year.</p>
<h2 id="if-youre-selling-give-yourself-time-to-get-ready">If you’re
selling, give yourself time to get ready</h2>
<p>Do the walk-through while there’s still time to touch up paint,
arrange a repair or book photos. Then price the home against sales and
active listings a buyer would honestly consider alongside it. I wouldn’t
stretch because the house two doors down got a big number in a different
market, and I wouldn’t renovate just because someone across town
did.</p>
<h2 id="if-youre-buying-use-the-extra-choice">If you’re buying, use the
extra choice</h2>
<p>Look at the houses you can afford now and compare the things you
won’t easily change. Even two homes with good views can ask very
different things of you in upkeep, daily travel and how you use the
space. Have a lender show you the payment you’d carry from day one. Buy
because the house and that payment make sense, not because you expect to
refinance later.</p>
<p>Two homes from my spring notes made the point nicely. <a href="/blog/potlatch-beach-road-marysville-waterfront">Potlatch
Beach Road in Marysville</a>, featured at $799,900, was high-bank Puget
Sound waterfront. <a href="/properties/4611-76th-street-mukilteo">4611
76th Street SW in Mukilteo</a>, listed at $975,000, offered an Olympic
Mountain view and a remodeled layout. That was the spring pricing, not a
notice that either is available.</p>
<p>If you have two neighborhoods in mind, tell me what you want to be
close to and how you’d use the house. I’d rather compare those than tell
you what a whole county is doing.</p>
</div>

<nav aria-label="Resources and contact" className={editorial.links}><a href="/sources">Market sources</a><a href="/properties/1406-potlatch-beach-road-marysville">Property archive: 1406 potlatch beach road marysville</a><a href="/properties/4611-76th-street-mukilteo">Property archive: 4611 76th street mukilteo</a><a href="/blog">All articles</a></nav>
</div>
</article>

        {/* FAQ section pulls answers verbatim from the FAQPage schema */}
        <FAQSection title="Questions I hear" faqs={[{"question":"What did the April 2026 NWMLS snapshot measure?","answer":"It described active listings and closed sales for its reporting period. It is a historical comparison, not a current mortgage quote or a prediction for an individual home."}]} />
      </main>
      <Footer />
    </>
  );
}
