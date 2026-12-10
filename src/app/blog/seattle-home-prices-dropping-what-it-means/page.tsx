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

const editorialStyles = {
  paragraph: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px' },
  heading: { fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 400, color: 'var(--color-forest)', margin: '48px 0 20px' },
  list: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px', paddingLeft: '1.5rem', listStyleType: 'revert' },
  item: { marginBottom: '10px' },
  link: { color: 'var(--color-forest)', textDecoration: 'underline', textUnderlineOffset: '3px' },
};

export default function SeattleHomePricesDroppingPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Seattle home prices fell. What does that mean for Snohomish County?"
          subtitle="By Kim Pelham · Updated December 9, 2026 · 3 min read"
          image="/images/hero-01-aerial-neighborhood.jpg"
          imageAlt="An aerial view of a residential neighborhood at sunset"
        />
        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            <p style={editorialStyles.paragraph}>
              That Seattle home-price headline got my attention, too. If you’re buying, you might be thinking, “Finally.” If you’re selling, maybe it’s more of an “Oh no.” Before you make a decision, let’s look at what’s happening a little closer to home.
            </p>

            <p style={editorialStyles.paragraph}>
              <a href="https://www.kuow.org/economy/2026-11-27/seattle-area-has-nations-fastest-dropping-home-prices-report-says" style={editorialStyles.link}>KUOW reported on November 27</a> that the Seattle area recorded the steepest year-over-year decline among the major markets in First American’s report. Economist Mark Fleming pointed to affordability and uncertainty in the tech job market. A change in mortgage rates can make a big difference to the monthly payment when the home already costs a lot.
            </p>

            <h2 style={editorialStyles.heading}>Here’s what I’m looking at in Snohomish County</h2>

            <p style={editorialStyles.paragraph}>
              The <a href="https://www.nwmls.com/market-snapshot-november-2026/" style={editorialStyles.link}>November 2026 NWMLS snapshot</a> and <a href="https://www.nwmls.com/wp-content/uploads/2026/12/Summary-November2026.pdf" style={editorialStyles.link}>county sales tables</a> compare November with the same month last year. These Snohomish County figures combine houses and condos:
            </p>

            <ul style={editorialStyles.list}><li style={editorialStyles.item}>Active inventory was <strong>up 52.3%</strong>.</li><li style={editorialStyles.item}>The median sale price was <strong>$697,475</strong>, down from <strong>$717,500</strong>.</li><li style={editorialStyles.item}><strong>506 homes closed</strong>, compared with <strong>696</strong> a year earlier.</li><li style={editorialStyles.item}>Homes that sold averaged <strong>49 days on the market</strong>, up from <strong>43</strong>.</li></ul>

            <p style={editorialStyles.paragraph}>
              More homes for sale and fewer closings mean sellers have real competition. That doesn’t tell me what your home is worth. A county median reflects the mix of homes that sold that month. I’d look at the homes a buyer would tour alongside yours, not assume your house lost the same percentage.
            </p>

            <h2 style={editorialStyles.heading}>If you’re buying, compare the whole payment</h2>

            <p style={editorialStyles.paragraph}>
              With more choices in some price ranges, you may have room to compare homes, keep an inspection in your offer, or ask the seller to help with closing costs. Ask your lender to run the numbers both ways. A smaller price and a credit toward closing costs don’t do the same thing. If you’re considering a rate buydown, find out what the payment will be once any temporary discount ends.
            </p>

            <p style={editorialStyles.paragraph}>
              Some FHA and VA loans may also be assumable. A listing doesn’t have to mention it for it to be worth asking about. Have your lender compare both the payment and your cash to close. I’ve written more about <Link href="/blog/assumable-mortgage-washington" style={editorialStyles.link}>taking over the seller’s mortgage</Link>, including the questions to ask first.
            </p>

            <p style={editorialStyles.paragraph}>
              Give your lender a monthly number you can live with today, including taxes, insurance and reserves for upkeep. I wouldn’t buy a home on the assumption that you’ll be able to refinance later.
            </p>

            <h2 style={editorialStyles.heading}>If you’re selling, walk through your home with a buyer’s eyes</h2>

            <p style={editorialStyles.paragraph}>
              I tell my sellers you want the best home at the best price. That doesn’t mean you need the fanciest kitchen on the block. It means that when buyers see your home next to the others in their budget, the price and condition make sense together.
            </p>

            <p style={editorialStyles.paragraph}>
              Start with what’s likely to show up in an inspection or distract somebody on a tour. Then pick the small jobs that help the rooms show well. A 3% price reduction on a $600,000 home is $18,000. That doesn’t make an $18,000 remodel a good idea. It does make a conversation about a few well-chosen repairs or staging worth having before you list.
            </p>

            <p style={editorialStyles.paragraph}>
              If spring is your goal, let’s walk through the house early enough to make a plan. I’m happy to tell you which things I’d do, which I’d leave alone, and what buyers can get for the same money nearby.
            </p>

            <p style={editorialStyles.paragraph}>
              For more on getting ready, see <Link href="/blog/pre-sale-renovation-roi-snohomish-2026" style={editorialStyles.link}>what I’d fix before selling</Link> and <Link href="/blog/first-72-hours" style={editorialStyles.link}>what to do in the first three days on the market</Link>.
            </p>

            <p style={editorialStyles.paragraph}>
              Always, Kim
            </p>

            <div style={styles.ctaBox}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 600, margin: '0 0 8px', color: 'var(--color-cream)' }}>
                Would you like to discuss what the current market means for your home or your real estate plans?
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', margin: '0 0 18px', color: 'rgba(248,245,240,0.85)' }}>
                I offer a complimentary 30-minute consultation to discuss your individual circumstances, answer your questions, and help you evaluate your options. There is no obligation.
              </p>
              <a href="https://thepelhamgroupnw.com/book" style={styles.ctaButton}>
                Schedule a conversation with Kim
              </a>
            </div>
            <p style={{ ...styles.bodyP, fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '40px', borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}>
              <em>Seattle statements above come from KUOW, &ldquo;Seattle area has nation&apos;s fastest dropping home prices, report says,&rdquo; by Joshua McNichols, published November 27, 2026, which reports on a First American report. Snohomish County figures come from the Northwest Multiple Listing Service November 2026 market report, released December 3, 2026. The $600,000 price reduction is a hypothetical example. This is general information, not advice about your specific situation.</em>
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
