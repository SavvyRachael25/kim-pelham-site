'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

const styles = {
  bodyP: {
    fontFamily: 'var(--font-body)',
    fontSize: '1.125rem',
    color: 'var(--color-text)',
    lineHeight: '1.8',
    marginBottom: '24px',
  } as const,
  h2: {
    fontFamily: 'var(--font-heading)',
    fontSize: '2rem',
    fontWeight: 400,
    color: 'var(--color-forest)',
    marginBottom: '20px',
    marginTop: '48px',
  } as const,
  callout: {
    background: 'var(--color-cream)',
    borderLeft: '4px solid var(--color-clay)',
    padding: '24px 28px',
    borderRadius: '0 4px 4px 0',
    margin: '32px 0',
  } as const,
  ctaBox: {
    background: 'var(--color-forest)',
    color: 'var(--color-cream)',
    padding: '40px 32px',
    borderRadius: '8px',
    margin: '48px 0 0',
    textAlign: 'center' as const,
  } as const,
  ctaButton: {
    display: 'inline-block',
    background: 'var(--color-clay)',
    color: 'var(--color-cream)',
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    fontSize: '1rem',
    padding: '14px 28px',
    borderRadius: '4px',
    textDecoration: 'none',
    marginTop: '16px',
  } as const,
  link: {
    color: 'var(--color-clay)',
  } as const,
};

export default function SeattleHomePricesDroppingPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Seattle Has the Fastest Dropping Home Prices in the Country, and This Is What It Means for Your House"
          subtitle="By Kim Pelham · December 3, 2026 · 5 min read"
          image="/images/hero-01-aerial-neighborhood.jpg"
          imageAlt="An aerial view of a residential neighborhood at sunset"
        />
        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <p style={{ ...styles.bodyP, fontWeight: 700 }}>
              This week KUOW reported that Seattle&apos;s single-family home prices dropped further over the past year than any other major city&apos;s. Washington came in first among all 50 states for home price drops, largely because of Seattle&apos;s influence.
            </p>
            <p style={styles.bodyP}>
              I am not going to dress this up. It is hard news to read. If you are buying, that headline sounds like good news. If you are selling, it can feel like an OMG moment. Both reactions are fair, and neither one is the whole story, so I will tell you what I think it means.
            </p>
            <h2 style={styles.h2}>What the report says</h2>
            <p style={styles.bodyP}>
              The report is from First American, the national real estate data company. KUOW talked to its chief economist, Mark Fleming. In KUOW&apos;s words: &ldquo;For years the Seattle metro area&apos;s home prices were among the fastest growing in the United States. But this past year, greater Seattle earned first place for moving in the other direction: Its single-family home prices dropped further than any other major city.&rdquo;
            </p>
            <p style={styles.bodyP}>
              Fleming said Seattle&apos;s high-tech job market is uncertain, so homebuyers are nervous. He also said this:
            </p>
            <div style={styles.callout}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', margin: '0', lineHeight: 1.7 }}>
                &ldquo;It&apos;s also a higher-priced market, and so small changes in mortgage rates can mean significant changes in the monthly payments. And so if buyers are sensitive to how much they can afford when rates go up, which they have done, it creates more of a curtailment or a pullback in demand relative to supply, and prices are the reflection of that.&rdquo;
              </p>
            </div>
            <p style={styles.bodyP}>
              He added that other West Coast and sunbelt cities are seeing prices drop too, just not quite as much as greater Seattle.
            </p>
            <p style={styles.bodyP}>
              What I take from that is that prices are falling because fewer buyers can carry the payment, not because the houses got worse. It is a story about jobs and rates. KUOW&apos;s story does not give a number, so I am not going to quote one from memory.
            </p>
            <h2 style={styles.h2}>Does This Reach Snohomish County?</h2>
            <p style={styles.bodyP}>
              I cannot answer that with certainty. The story is about greater Seattle, and it does not mention Snohomish County. What I can tell you is what I have already published. At the end of August, Snohomish County had 39.3% more homes for sale than a year earlier, and the median sale price was $724,500. Those come from the NWMLS snapshot released September 3, and I wrote them up on September 15. That is a market where buyers got more choice and sellers have to earn the sale. It is not a crash.
            </p>
            <p style={styles.bodyP}>
              I am not going to tell you we are safe from what is happening in Seattle, and I am not going to tell you we will follow it. Nobody who is being honest can. I am watching the next NWMLS snapshot.
            </p>
            <h2 style={styles.h2}>If you are buying</h2>
            <p style={styles.bodyP}>
              Use the time. Tour more than you think you need to, because the comparison is what teaches you what a fair price looks like on a given street. Negotiate on the things that cost sellers less than a price cut: closing credits, repairs, a rate buydown, a longer close. And get pre-approved at today&apos;s rate, not the one you are hoping for. If rates drop, you refinance. If they don&apos;t, you already own the house.
            </p>
            <p style={styles.bodyP}>
              Fleming&apos;s point is that the payment is what is holding buyers back. So learn the ways to lower it. A rate buydown is one. Taking over a seller&apos;s existing mortgage is another, and I wrote about how that works in{' '}
              <Link href="/blog/assumable-mortgage-washington" style={styles.link}>
                Can I Take Over the Seller&apos;s Mortgage?
              </Link>
            </p>
            <h2 style={styles.h2}>If you are selling</h2>
            <p style={styles.bodyP}>
              This is the part that makes sellers nervous, and it should get your attention. What does this mean for your house? I can&apos;t answer that from a headline. I can answer it from your street, your house and your timing.
            </p>
            <p style={styles.bodyP}>
              Without seeing your house, I can still tell you this. A nervous buyer pays for certainty and pays less for risk. Homes that are priced on the comps and ready on day one still get attention. The ones that sit are priced on what the neighbor got in 2022, or listed with the deferred maintenance still on the to-do list.
            </p>
            <p style={styles.bodyP}>
              The math is simple. A 3% price cut on a $600,000 home is $18,000. That is an example, not a forecast. The cut on day 21 costs more than the work you skipped on day one.
            </p>
            <p style={styles.bodyP}>
              If you are thinking of selling this spring, the prep starts now. These are the three pieces I would read first:
            </p>
            <ul style={{ ...styles.bodyP, paddingLeft: '24px' }}>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/staging-beats-price-cuts" style={styles.link}>
                  Why Staging Beats Price Cuts: A Data-Driven Case
                </Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/pre-sale-renovation-roi-snohomish-2026" style={styles.link}>
                  Should You Renovate Before Selling Your Snohomish County Home? A 2026 ROI Reality Check
                </Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/first-72-hours" style={styles.link}>
                  The First 72 Hours: Why They Make or Break Your Home Sale
                </Link>
              </li>
            </ul>
            <p style={styles.bodyP}>
              And if you think you want to sell this spring, call me. Let&apos;s talk about it.
            </p>
            <p style={{ ...styles.bodyP, fontFamily: 'var(--font-handwritten)', fontSize: '1.6rem', color: 'var(--color-forest)', marginTop: '40px' }}>
              Always, Kim
            </p>
            <div style={styles.ctaBox}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 600, margin: '0 0 8px', color: 'var(--color-cream)' }}>
                Would you like to know what this means for your house?
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', margin: '0 0 18px', color: 'rgba(248,245,240,0.85)' }}>
                Pick a time, and I will call you for a thirty-minute conversation. There is no pressure and no script.
              </p>
              <a href="https://thepelhamgroupnw.com/book" style={styles.ctaButton}>
                Book a call with Kim
              </a>
            </div>
            <h2 style={styles.h2}>Related reading</h2>
            <ul style={{ ...styles.bodyP, paddingLeft: '24px' }}>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/snohomish-county-buyers-market-september-2026" style={styles.link}>
                  Snohomish County Has 39% More Homes for Sale. Is It a Buyer&apos;s Market Yet?
                </Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/buying-a-home-snohomish-county-steps" style={styles.link}>
                  Buying a Home in Snohomish County: The Real Order of Operations
                </Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/sell-above-market-value" style={styles.link}>
                  How to Sell 5% Above Market Value in Snohomish County
                </Link>
              </li>
            </ul>
            <p style={{ ...styles.bodyP, fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '40px', borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}>
              <em>Seattle price statements and quotes above come from KUOW, &ldquo;Seattle area has nation&apos;s fastest dropping home prices, report says,&rdquo; by Joshua McNichols, published November 27, 2026, which reports on a First American report. Snohomish County figures come from the Northwest Multiple Listing Service August 2026 Market Snapshot, published September 3, 2026. The $600,000 price cut is a hypothetical example. This is general information, not advice about your specific situation.</em>
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
