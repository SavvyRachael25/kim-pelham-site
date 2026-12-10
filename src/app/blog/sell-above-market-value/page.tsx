'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import GuideGate from '@/components/GuideGate';
import TextMeAsk from '@/components/TextMeAsk';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';

const editorialStyles = {
  paragraph: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px' },
  heading: { fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 400, color: 'var(--color-forest)', margin: '48px 0 20px' },
  list: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px', paddingLeft: '1.5rem', listStyleType: 'revert' },
  item: { marginBottom: '10px' },
  link: { color: 'var(--color-forest)', textDecoration: 'underline', textUnderlineOffset: '3px' },
};

export default function SellAboveMarketValuePage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="The staging and pricing plan I use before a home goes on the market"
          subtitle="By Kim Pelham - April 2026 - 4 min read"
          image="/images/hero-02-warm-kitchen.jpg"
          imageAlt="Beautifully staged kitchen in a Snohomish County home"
        />

        {/* Article Content */}
        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            <p style={editorialStyles.paragraph}>
              The first thing I want you to know is that you don’t have to move out or buy a houseful of new furniture to get ready to sell. And you don’t have to pick a high asking price just to give yourself room to come down.
            </p>

            <p style={editorialStyles.paragraph}>
              I make those decisions together with you. We look at what buyers will see, what else is for sale and what similar homes actually sold for. Then we decide where your time and money are worth spending.
            </p>

            <h2 style={editorialStyles.heading}>Start with the rooms people will use every day</h2>

            <p style={editorialStyles.paragraph}>
              I like to walk the house as if I’ve never been there. Can I get from the front door to the living room without walking around a chair? Can I tell where the dining table goes? Is there enough light to see the kitchen counters in the listing photos?
            </p>

            <p style={editorialStyles.paragraph}>
              When a home is occupied, I usually start with three passes:
            </p>

            <ol style={editorialStyles.list}><li style={editorialStyles.item}><strong>Clear the surfaces.</strong> Pack the extras on the kitchen counter, thin out a crowded closet and put personal photos somewhere safe. Keep the things you actually use. You still have to live there.</li><li style={editorialStyles.item}><strong>Move what’s in the way.</strong> Try one fewer chair, shift a sofa to open up the walk from room to room, or put a piece in storage if it makes the room hard to use. Often, the furniture you already have is enough.</li><li style={editorialStyles.item}><strong>Finish the rooms that need it.</strong> I start with the living room, kitchen and primary bedroom. Open the blinds, turn on the lamps and clear enough space for buyers to see what’s there. Then take a photo from the doorway. You’ll spot things you may not notice while standing in the room.</li></ol>

            <p style={editorialStyles.paragraph}>
              In the <a href="https://www.nar.realtor/research-and-statistics/research-reports/profile-of-home-staging" style={editorialStyles.link}>2025 National Association of REALTORS® staging survey</a>, 83% of responding buyers’ agents said staging helped buyers picture themselves living in the home. That’s a useful reason to stage. It isn’t a promise that your house will sell faster or for a particular amount.
            </p>

            <h2 style={editorialStyles.heading}>Know what’s in a staging quote</h2>

            <p style={editorialStyles.paragraph}>
              A consultation gives you a plan that you can carry out yourself. Occupied staging uses much of what you already own and brings in pieces where needed. A vacant home may need furniture rental, delivery and pickup.
            </p>

            <p style={editorialStyles.paragraph}>
              Ask what’s included and how long the quote covers. If furniture will be rented, find out what another month would cost. If you’re still living in the house, ask what you can reasonably keep in place between showings. I’d rather make a plan you can stick with than one that has you packing away the coffee maker every morning.
            </p>

            <h2 style={editorialStyles.heading}>Price from what sold, then look at what’s for sale</h2>

            <p style={editorialStyles.paragraph}>
              I start with nearby sales, often from the last 60 to 90 days if they give us enough good examples. I look at condition, updates, the lot and features that actually matter to buyers looking at that house. Then I check the active listings. Those are the choices a buyer has the day we go live.
            </p>

            <p style={editorialStyles.paragraph}>
              Search limits matter, too. A buyer who sets a $650,000 cap may not see a home listed at $655,000. That’s a reason to talk about where your price puts you in a search, not a reason to pick a number that the recent sales don’t support.
            </p>

            <h2 style={editorialStyles.heading}>Look at what you’ll take home, not just the headline price</h2>

            <p style={editorialStyles.paragraph}>
              An offer above asking can be a good one. I still want to know whether it includes a seller credit, what the buyer is asking to inspect or finance, and whether the closing date works for you. I’d put likely proceeds and the terms side by side so you can compare two offers without guessing which is better.
            </p>

            <p style={editorialStyles.paragraph}>
              And if your home is already listed and hasn’t had much interest, I wouldn’t assume the only answer is a price cut. I’d look first at the photos, showing access, what’s come on the market since launch and what recent sales tell us. Sometimes the price does need to change. It helps to know why before you change it.
            </p>

            <p style={editorialStyles.paragraph}>
              If you’re wondering about a room you don’t know what to do with, or you’re between two asking prices, those are good places to start. I’m happy to look at the house with you and explain what I’d do and what I’d leave alone.
            </p>

            <TextMeAsk question="What would I do to get your house ready to sell?" page="sell-above-market-value" />

            {/* FAQ Section */}
            <section style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid var(--color-border)' }}>
              <p style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.375rem', color: 'var(--color-clay)', margin: '0 0 6px 0' }}>common questions</p>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 400, color: 'var(--color-forest)', margin: '0 0 32px 0' }}>
                Frequently Asked Questions
              </h2>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  How much does home staging cost?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  Ask for a written estimate that says what is included. A consultation, arranging your existing furniture and renting furniture for a vacant home aren’t the same job.
                </p>
              </div>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  Can staging help buyers picture living in a home?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  Yes. In the 2025 NAR staging survey, 83% of responding buyers’ agents said it helped. That isn’t a prediction for your particular home.
                </p>
              </div>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  How do you decide where to price a home?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  Start with nearby comparable sales, then look at what buyers can choose from now. Condition and features matter, and so does which listings a buyer sees at their search limit.
                </p>
              </div>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  What should I compare when there’s more than one offer?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  Put likely proceeds, credits, financing, inspection terms and closing dates side by side. The highest headline price might not be the best choice for you.
                </p>
              </div>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  Does every home need full staging?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  No. I’d start by seeing what you already have. Clearing surfaces or moving a piece of furniture may be enough to help buyers understand the room.
                </p>
              </div>
            </section>

            {/* Related Posts Section */}
            <section style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid var(--color-border)' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.75rem',
                  fontWeight: 400,
                  color: 'var(--color-forest)',
                  marginBottom: '32px',
                }}
              >
                Related Articles
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                <Link
                  href="/blog/staging-psychology"
                  style={{
                    padding: '24px',
                    border: '1px solid var(--color-border)',
                    borderRadius: '4px',
                    backgroundColor: 'var(--color-cream)',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(47, 82, 51, 0.08)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.125rem',
                      fontWeight: 400,
                      color: 'var(--color-forest)',
                      marginBottom: '8px',
                    }}
                  >
                    The Psychology of Home Staging
                  </h4>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: 'var(--color-text)',
                    }}
                  >
                    Home Staging
                  </p>
                </Link>

                <Link
                  href="/blog/first-72-hours"
                  style={{
                    padding: '24px',
                    border: '1px solid var(--color-border)',
                    borderRadius: '4px',
                    backgroundColor: 'var(--color-cream)',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(47, 82, 51, 0.08)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.125rem',
                      fontWeight: 400,
                      color: 'var(--color-forest)',
                      marginBottom: '8px',
                    }}
                  >
                    What to do in the first 72 hours after listing your home
                  </h4>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: 'var(--color-text)',
                    }}
                  >
                    Selling Strategy
                  </p>
                </Link>
              </div>
            </section>
            <GuideGate
              guide="home-sellers"
              title="The pre-listing guide, free"
              blurb="The preparation that earns the number: a 90-day timeline, the pricing chapter, staging, and every cost in a sale. Eight pages, designed to print."
            />


            {/* CTA Section */}
            <section style={{ marginTop: '80px', padding: '40px', backgroundColor: 'var(--color-cream)', borderRadius: '4px', textAlign: 'center' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '2rem',
                  fontWeight: 400,
                  color: 'var(--color-forest)',
                  marginBottom: '16px',
                }}
              >
                Not Every Home Needs Full Staging. Let&apos;s Talk About Yours.
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.125rem',
                  color: 'var(--color-text)',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                }}
              >
                I’m happy to walk through the house with you and talk about what I’d do, what I’d leave alone, and where I’d start on price.
              </p>
              <a
                href="sms:+14252509422"
                style={{ display: 'inline-block', padding: '16px 40px', backgroundColor: 'var(--color-clay)', color: '#fff', fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 600, borderRadius: '4px', textDecoration: 'none' }}
              >
                Text me: 425-250-9422
              </a>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text-light)', margin: '16px 0 0' }}>
                Or <Link href="/book" style={{ color: 'var(--color-clay)', fontWeight: 600 }}>book a 30-minute call</Link> and I&apos;ll call you.
              </p>
            </section>

            {/* Back to Blog Link */}
            <Link
              href="/blog"
              style={{
                display: 'inline-block',
                marginTop: '40px',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                color: 'var(--color-clay)',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-forest)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-clay)';
              }}
            >
              &larr; Back to Blog
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
