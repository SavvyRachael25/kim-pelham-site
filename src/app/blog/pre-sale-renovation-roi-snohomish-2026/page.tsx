'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import GuideGate from '@/components/GuideGate';
import TextMeAsk from '@/components/TextMeAsk';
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
  h3: {
    fontFamily: 'var(--font-heading)',
    fontSize: '1.5rem',
    fontWeight: 500,
    color: 'var(--color-forest)',
    marginBottom: '14px',
    marginTop: '32px',
  } as const,
  callout: {
    background: 'var(--color-cream)',
    borderLeft: '4px solid var(--color-clay)',
    padding: '24px 28px',
    borderRadius: '0 4px 4px 0',
    margin: '32px 0',
  } as const,
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    margin: '24px 0 32px',
  } as const,
  th: {
    textAlign: 'left' as const,
    borderBottom: '2px solid var(--color-forest)',
    padding: '12px 10px',
    color: 'var(--color-forest)',
    fontWeight: 700,
  } as const,
  td: {
    borderBottom: '1px solid var(--color-border)',
    padding: '12px 10px',
    color: 'var(--color-text)',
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
};

const editorialStyles = {
  paragraph: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px' },
  heading: { fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 400, color: 'var(--color-forest)', margin: '48px 0 20px' },
  list: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px', paddingLeft: '1.5rem', listStyleType: 'revert' },
  item: { marginBottom: '10px' },
  link: { color: 'var(--color-forest)', textDecoration: 'underline', textUnderlineOffset: '3px' },
};

export default function PreSaleRenovationROIPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Should you renovate before selling your Snohomish County home?"
          subtitle="By Kim Pelham · June 9, 2026 · 4 min read"
          image="/images/hero-02-warm-kitchen.jpg"
          imageAlt="A staged kitchen photographed for listing"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            <p style={editorialStyles.paragraph}>
              If you’re selling in the next few months, I wouldn’t start by calling someone for a kitchen remodel. I’d start by walking through the house and making three lists: what needs repair, what would help it show, and what the next owner can decide for themselves.
            </p>

            <p style={editorialStyles.paragraph}>
              A loose stair rail belongs on the first list. Worn carpet in the room that gets the most use might belong on the second. Perfectly good cabinets that happen to be a color you wouldn’t pick today? I’d probably leave those alone.
            </p>

            <h2 style={editorialStyles.heading}>Start with the things you can see and use</h2>

            <ul style={editorialStyles.list}><li style={editorialStyles.item}><strong>Paint where it’s needed.</strong> I’d look first at scuffed hallways, rough trim, and the front door. A few touch-ups may be enough. If we’re painting a whole room, I like to check samples in daylight and after dark before buying gallons of anything.</li><li style={editorialStyles.item}><strong>Get the lighting right.</strong> Clean the fixtures, replace burned-out bulbs, and see how the rooms feel with the curtains open. A lamp in a dark corner might do more for the photos than a new set of fixtures.</li><li style={editorialStyles.item}><strong>Fix the worst flooring first.</strong> If the hardwood can be repaired or refinished, get a quote before covering it. If the carpet in one room is badly worn, price that room before assuming everything has to match.</li><li style={editorialStyles.item}><strong>Make the rooms easy to read.</strong> For a home you’re still living in, that might mean moving a chair, clearing the counters and showing that the dining table seats six. I’d rather work with what you have than give you a shopping list for a house you’re leaving.</li></ul>

            <p style={editorialStyles.paragraph}>
              If you find an active leak, electrical trouble or damage you don’t understand, get it looked at before you spend a dollar making the room prettier. Cosmetic work isn’t a substitute for addressing a problem or disclosing it appropriately.
            </p>

            <h2 style={editorialStyles.heading}>Use the return figures to ask better questions</h2>

            <p style={editorialStyles.paragraph}>
              The <a href="https://www.jlconline.com/cost-vs-value/2024/national/" style={editorialStyles.link}>2024 national Cost vs. Value report from JLC</a> estimated that a garage-door replacement recouped about 194% of its cost at resale, while a major upscale kitchen remodel recouped 38%. Those are national estimates for specific projects. They do not tell us what your garage door or kitchen will add to the price.
            </p>

            <p style={editorialStyles.paragraph}>
              That’s why I look at nearby sales and what buyers can choose from today. If the homes you’ll compete with in Everett or Mill Creek are clean, well lit and in good repair, those are useful comparisons. I wouldn’t use a countywide average to decide whether you should replace a countertop.
            </p>

            <h2 style={editorialStyles.heading}>The big jobs I’d be slow to take on</h2>

            <p style={editorialStyles.paragraph}>
              A full kitchen remodel, a room addition or an elaborate patio can make sense if you’re going to stay and enjoy it. On a short selling timeline, I’d want a very good reason to take on the expense and the risk of a delay.
            </p>

            <p style={editorialStyles.paragraph}>
              If the kitchen is sound, think about a good cleaning, a small repair or a lighting change first. If the yard needs attention, you may get what you need by trimming shrubs, clearing the walk and tidying the beds. Let the next owner pick the outdoor kitchen.
            </p>

            <h2 style={editorialStyles.heading}>Set the budget before the work starts</h2>

            <p style={editorialStyles.paragraph}>
              Get written quotes for the items you’re considering. Put the price, the time it’ll take and what happens if something unexpected comes up on the same page. Then decide what you’ll do, what you’ll do only if there’s room in the budget, and what you’ll skip.
            </p>

            <p style={editorialStyles.paragraph}>
              If a contractor or broker offers to have you pay from the sale proceeds, ask for the terms in writing before work starts. What happens if closing is delayed or the sale doesn’t close? You should know what you owe and when, before anyone picks up a paintbrush.
            </p>

            <p style={editorialStyles.paragraph}>
              If you have a list of things you think you need to do before selling, I’m happy to walk through it with you. We might find a few things you can cross off without spending a penny.
            </p>

            <TextMeAsk question="Which updates make sense for your house?" page="pre-sale-renovation-roi-snohomish-2026" />

            <GuideGate

              guide="home-sellers"

              title="The pre-listing guide, free"

              blurb="The 90-day timeline working backward from listing day, what staging costs, and every line item in a sale with real ranges. Eight pages, designed to print."

            />


            <div style={styles.ctaBox}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 600, margin: '0 0 8px', color: 'var(--color-cream)' }}>
                Get the free Pre-Sale Renovation Playbook
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', margin: '0 0 18px', color: 'rgba(248,245,240,0.85)' }}>
                What to fix, what to skip, and what to ask before you hire anyone.
              </p>
              <Link href="/listwithkim" style={styles.ctaButton}>
                Send me the Playbook
              </Link>
            </div>

            <h2 style={styles.h2}>Related reading</h2>
            <ul style={{ ...styles.bodyP, paddingLeft: '24px' }}>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/sale-to-list-ratio" style={{ color: 'var(--color-clay)' }}>
                  Understanding your sale-to-list ratio
                </Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/staging-beats-price-cuts" style={{ color: 'var(--color-clay)' }}>
                  A staging and pricing comparison
                </Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/staging-psychology" style={{ color: 'var(--color-clay)' }}>
                  The Psychology of Staging: Why Your Brain Believes a Staged Home Is Worth More
                </Link>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <Link href="/blog/sell-above-market-value" style={{ color: 'var(--color-clay)' }}>
                  The staging and pricing plan I use before a home goes on the market
                </Link>
              </li>
            </ul>

            <p style={{ ...styles.bodyP, fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '40px', borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}>
              <em>The percentages from the 2024 Cost vs Value Report reflect national averages and are not a guarantee of returns in your specific market or on your specific home. Kim Pelham is a licensed real estate broker in Washington State, brokered by Katrina Eileen Real Estate.</em>
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
