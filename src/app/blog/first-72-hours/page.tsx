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

export default function FirstSeventyTwoHoursPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
      <InnerHero
        title="What to do in the first 72 hours after listing your home"
        subtitle="By Kim Pelham - March 15, 2026 - 3 min read"
        image="/images/hero-02-warm-kitchen.jpg"
        imageAlt="First 72 hours of a home listing"
      />

        {/* Article Content */}
        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            <p style={editorialStyles.paragraph}>
              The first few days on the market are worth paying attention to. They’re when buyers with saved searches may first see your home, and when you start learning whether your price, photos and showing plan are doing their job.
            </p>

            <p style={editorialStyles.paragraph}>
              I want you ready for that attention. I don’t want you spending three days staring at your phone. A home can sell well without an offer by Sunday.
            </p>

            <h2 style={editorialStyles.heading}>Before the listing goes live</h2>

            <p style={editorialStyles.paragraph}>
              This is when the bulk of the work should happen. I like to start the conversation a few weeks ahead when the timeline allows. We decide what can realistically get done, arrange staging and photography, and look at the most recent sales one more time before settling on a price.
            </p>

            <p style={editorialStyles.paragraph}>
              We also make a plan for showings. If you’re living in the house, decide how much notice you need, where pets will go and how you’ll handle the hours when someone is likely to ask to see it. A good showing plan is one you and the people in your house can actually follow.
            </p>

            <h2 style={editorialStyles.heading}>Day one: Check what buyers see</h2>

            <p style={editorialStyles.paragraph}>
              Once the listing is live, look at it on a phone. Does the first photo make sense? Can you tell right away if there’s a garage, a usable yard or a bedroom on the main floor? Are the showing instructions correct? If something is wrong or hard to find, fix it early. Listing sites don’t all update at the same speed, so check again after giving the information time to reach them.
            </p>

            <p style={editorialStyles.paragraph}>
              At home, keep the paths clear and let the light in. I’d rather you do a quick reset than try to keep the house looking like nobody lives there.
            </p>

            <h2 style={editorialStyles.heading}>Day two: Look for patterns</h2>

            <p style={editorialStyles.paragraph}>
              Ask your broker how many showings were requested and how many actually happened. A few requests that couldn’t fit the schedule can point to an access problem. If people are coming through and several give the same feedback about condition or price, that’s worth a conversation. One buyer who didn’t like the carpet isn’t a trend.
            </p>

            <p style={editorialStyles.paragraph}>
              If you’re doing an open house, make sure the time works for you and is shown correctly in the listing. You don’t have to pack every possible showing into one weekend.
            </p>

            <h2 style={editorialStyles.heading}>Day three: Review the whole offer or decide what to watch next</h2>

            <p style={editorialStyles.paragraph}>
              If an offer comes in, compare the price, any seller credits, financing, inspection terms and closing date. Check the response deadline. A good first offer deserves a real look; it doesn’t need to be accepted or passed over just because it came first.
            </p>

            <p style={editorialStyles.paragraph}>
              If there’s no offer, I ask what we know so far. Were comparable homes drawing showings? Can buyers get in? Did another similar home hit the market at a different price? The answers can tell us whether to fix something now or give the listing a little more time.
            </p>

            <p style={editorialStyles.paragraph}>
              Before your listing goes live, agree with your broker on when you’ll talk next and what you’ll review. I like a short check-in after the first few days so you know what happened and don’t have to read too much into a quiet afternoon.
            </p>

            <TextMeAsk question="What would the first 72 hours look like for your house?" page="first-72-hours" />

            {/* FAQ Section */}
            <section style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid var(--color-border)' }}>
              <p style={{ fontFamily: 'var(--font-handwritten)', fontSize: '1.375rem', color: 'var(--color-clay)', margin: '0 0 6px 0' }}>common questions</p>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 400, color: 'var(--color-forest)', margin: '0 0 32px 0' }}>
                Frequently Asked Questions
              </h2>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  When should I start getting the house ready?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  Start a few weeks ahead if you can. Give yourself enough time for cleaning, staging, photos, a pricing check, and making a showing plan you can live with.
                </p>
              </div>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  How quickly will buyers see my listing?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  People with saved searches may see it quickly. Listing sites don’t all update at the same speed, so check your listing again after giving the information time to reach them.
                </p>
              </div>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  What if nobody has made an offer by day three?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  Look at showing requests, access, feedback and what comparable homes are doing. Use those facts to decide whether anything needs adjusting.
                </p>
              </div>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  Should I accept the first offer?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  Take it seriously and check the response deadline. Compare the price, any seller credits, financing, inspection terms and closing date before deciding.
                </p>
              </div>

              <div style={{ marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-forest)', margin: '0 0 10px 0' }}>
                  What should I ask my broker after launch?
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-text)', lineHeight: 1.75, margin: 0 }}>
                  Agree on a check-in after the first few days. Ask how many showings were requested, how many happened, and whether any feedback repeated.
                </p>
              </div>
            </section>

            {/* Related Posts Section */}
            <section style={{ marginTop: '80px', paddingTop: '40px', borderTop: `1px solid var(--color-border)` }}>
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
                    border: `1px solid var(--color-border)`,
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
                  href="/blog/sale-to-list-ratio"
                  style={{
                    padding: '24px',
                    border: `1px solid var(--color-border)`,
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
                    Understanding Sale-to-List Ratio
                  </h4>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: 'var(--color-text)',
                    }}
                  >
                    Market Insights
                  </p>
                </Link>
              </div>
            </section>
            <GuideGate
              guide="home-sellers"
              title="Take the pre-listing guide with you"
              blurb="The 90-day timeline that gets a house ready, the pricing chapter, what staging actually costs, and every line item in a sale with real numbers. Eight pages, designed to print."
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
                Ready to Make Your First 72 Hours Count?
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
                If you’re getting ready to list, I’m happy to talk through your first-week plan.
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
              ← Back to Blog
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
