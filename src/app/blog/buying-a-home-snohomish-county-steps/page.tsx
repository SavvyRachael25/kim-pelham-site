'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';
import FAQSection from '@/components/FAQSection';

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
  link: { color: 'var(--color-clay)' } as const,
};

const faqs = [
  { question: "Do I need 20% down to buy a home?", answer: "Not necessarily. A lender can compare the monthly payment, cash to close and mortgage insurance for different down payments, and tell you whether assistance is an option." },
  { question: "When should I get preapproved?", answer: "Talk to lenders before touring seriously. A preapproval helps you know what may be available, but it isn’t a guarantee or a reason to raise your budget." },
  { question: "How long does it take to get the keys?", answer: "A financed purchase might take 30 to 45 days from acceptance. That’s a planning estimate. Confirm timing, recording and possession with your lender, escrow and your contract." },
  { question: "What do I do after my offer is accepted?", answer: "Put the deposit and inspection deadlines on your calendar. Your lender and escrow will guide you through the loan, title and closing. Plan for a final walkthrough." },
  { question: "What should I ask a buyer’s agent before I sign?", answer: "Ask who handles showings and calls, how fees work, and how the agreement works if you decide to stop looking." },
];

const editorialStyles = {
  paragraph: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px' },
  heading: { fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 400, color: 'var(--color-forest)', margin: '48px 0 20px' },
  list: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px', paddingLeft: '1.5rem', listStyleType: 'revert' },
  item: { marginBottom: '10px' },
  link: { color: 'var(--color-forest)', textDecoration: 'underline', textUnderlineOffset: '3px' },
};

export default function BuyingStepsPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Buying a home in Snohomish County: six steps, in the order I’d do them"
          subtitle="By Kim Pelham · August 18, 2026 · 4 min read"
          image="/images/lifestyle-01-farmers-market.jpg"
          imageAlt="A Snohomish County farmers market on a summer morning"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            <p style={editorialStyles.paragraph}>
              Before you open another listing, sit down with a regular month of expenses. The payment that works on paper may feel different when childcare, groceries and the truck payment come out in the same week. I’d rather we figure that out at your kitchen table than after you’ve found a house you love.
            </p>

            <p style={editorialStyles.paragraph}>
              Here’s the order I’d follow, whether you’re buying your first place or it’s been a while.
            </p>

            <h2 style={editorialStyles.heading}>1. Pick a payment you can live with</h2>

            <p style={editorialStyles.paragraph}>
              Think about what you want left after the bills. Then work backward to a home price. The mortgage is only part of it. Ask your lender to factor in taxes, insurance, association dues if there are any, and cash to close. Set something aside for repairs, too. A roof won’t wait just because you spent your savings moving in.
            </p>

            <p style={editorialStyles.paragraph}>
              Check your credit report early so there’s time to fix errors. If the down payment is the part keeping you from starting, you don’t automatically need 20%. Ask about loan options, mortgage insurance and <Link href="/blog/down-payment-assistance-snohomish-county" style={editorialStyles.link}>down payment assistance</Link> before you decide it’s out of reach.
            </p>

            <h2 style={editorialStyles.heading}>2. Talk to lenders before you tour seriously</h2>

            <p style={editorialStyles.paragraph}>
              A <a href="https://www.consumerfinance.gov/owning-a-home/explore/get-a-preapproval-letter/" style={editorialStyles.link}>preapproval letter</a> gives a seller a reason to believe you can finance the purchase. It’s also a good way to find out what a lender still needs from you. It isn’t a guarantee or a reason to raise your budget.
            </p>

            <p style={editorialStyles.paragraph}>
              When comparing lenders, ask for the same price and down payment. Then look at the full payment and the cash you’d need to bring, not just the rate someone put in the biggest type.
            </p>

            <h2 style={editorialStyles.heading}>3. Find out who’ll actually be there with you</h2>

            <p style={editorialStyles.paragraph}>
              Ask your agent who handles showings, who answers when you call, and what happens when you like a place they think is wrong for you. Get the fees and terms clear before you sign an agreement.
            </p>

            <p style={editorialStyles.paragraph}>
              A lot of people need to see homes in the evenings or on weekends. I want to be the person standing there with you when it’s time to look at the crawl space and ask a few more questions.
            </p>

            <h2 style={editorialStyles.heading}>4. Compare the houses, not just the listings</h2>

            <p style={editorialStyles.paragraph}>
              A place in Everett with a shorter commute and work to do might suit you better than a house farther out that doesn’t need much. Drive the route when you’d actually be using it. Ask about what was repaired, what’s included, and the costs you won’t see in the photos.
            </p>

            <p style={editorialStyles.paragraph}>
              <a href="https://www.nwmls.com/market-snapshot-november-2026/" style={editorialStyles.link}>NWMLS reported 52.3% more active listings in Snohomish County in November 2026 than a year earlier</a>. That’s a countywide snapshot. I’d look at similar sales and how long the particular home has been listed before deciding how much room we have.
            </p>

            <h2 style={editorialStyles.heading}>5. Put the whole offer together</h2>

            <p style={editorialStyles.paragraph}>
              A seller will look at price, financing, closing date, earnest money and conditions. Earnest money is the deposit you agree to put down under the contract. A contingency is a condition that can give you options if something doesn’t go as expected. We’ll go through when the deposit is due and what you could risk by giving up a protection.
            </p>

            <p style={editorialStyles.paragraph}>
              I like buyers to have time to inspect when the deal allows it. An offer that feels good on the day you sign should still feel good after you’ve had a closer look.
            </p>

            <h2 style={editorialStyles.heading}>6. Keep track of the dates from acceptance to keys</h2>

            <p style={editorialStyles.paragraph}>
              Once the offer is accepted, put the deposit and inspection deadlines on your calendar. Your lender may order an appraisal and finish reviewing the loan. Escrow coordinates title, paperwork and the money. Near the end, you’ll do a final walkthrough, review the <a href="https://www.consumerfinance.gov/owning-a-home/close/review-documents-before-closing/" style={editorialStyles.link}>closing documents</a> and sign. We’ll confirm when the sale records and when the contract says you get the keys.
            </p>

            <p style={editorialStyles.paragraph}>
              A financed purchase might take around 30 to 45 days after acceptance. That’s a planning estimate. We’ll set a timeline with your lender and escrow before it goes in the offer.
            </p>

            <p style={editorialStyles.paragraph}>
              If you’re still at step one, you don’t need to be ready to buy to ask a question. <Link href="/buyers" style={editorialStyles.link}>Here’s how I work with buyers</Link>.
            </p>

            <div style={styles.ctaBox}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', marginBottom: '8px' }}>
                Ready to start, or just ready to ask questions?
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', opacity: 0.85 }}>
                If you’re working out whether now is the right time, I’m happy to talk through where to start.
              </p>
              <Link href="/buyers" style={styles.ctaButton}>
                See how I work with buyers
              </Link>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', marginTop: '16px', opacity: 0.85 }}>
                Or call or text me directly: <a href="tel:+14252509422" style={{ color: 'var(--color-cream)' }}>425-250-9422</a>
              </p>
            </div>
          </div>
        </article>

        <FAQSection title="Home buying: quick answers" faqs={faqs} backgroundColor="var(--color-cream)" />
      </main>
      <Footer />
    </>
  );
}
