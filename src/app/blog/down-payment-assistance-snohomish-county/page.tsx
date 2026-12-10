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
  { question: "Is there down payment assistance in Snohomish County?", answer: "Yes. Ask a participating lender about Home Advantage, House Key Opportunity and Covenant, and confirm the current rules with the Washington State Housing Finance Commission." },
  { question: "How does standard Home Advantage assistance work?", answer: "The standard option uses a separate 0% loan with deferred payment of up to 30 years. It is paired with a Home Advantage first mortgage and may be due earlier, such as when you sell or refinance." },
  { question: "How does the Covenant Homeownership Program work?", answer: "It provides a 0% loan to buyers who meet specific first-time buyer, income and family-history rules. Some borrowers may qualify for forgiveness after five years if additional requirements are met." },
  { question: "Do I have to take a class?", answer: "Ask the participating lender which Commission-approved homebuyer class your program requires and when to take it." },
  { question: "Can down payment assistance be combined with seller credits?", answer: "It depends on the loan, the assistance program and what the seller agrees to. Have the lender compare cash to close and show you in writing what each credit may cover." },
];

const editorialStyles = {
  paragraph: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px' },
  heading: { fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 400, color: 'var(--color-forest)', margin: '48px 0 20px' },
  list: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px', paddingLeft: '1.5rem', listStyleType: 'revert' },
  item: { marginBottom: '10px' },
  link: { color: 'var(--color-forest)', textDecoration: 'underline', textUnderlineOffset: '3px' },
};

export default function DownPaymentAssistancePage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Down payment assistance in Snohomish County: where I’d start"
          subtitle="By Kim Pelham · August 18, 2026 · 3 min read"
          image="/images/hero-03-porch-connection.jpg"
          imageAlt="A front porch of a Snohomish County home"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            <p style={editorialStyles.paragraph}>
              If the monthly payment looks possible but the cash to close is what stops you, here are three programs I’d ask a lender about in Snohomish County.
            </p>

            <h2 style={editorialStyles.heading}>Home Advantage: Ask about the standard option</h2>

            <p style={editorialStyles.paragraph}>
              The Washington State Housing Finance Commission pairs a Home Advantage first mortgage with a separate loan to help with upfront costs. The standard assistance option has no interest and defers payment for up to 30 years. There’s generally no monthly payment on that second loan, but the balance doesn’t disappear. It can come due earlier, for example when you sell or refinance.
            </p>

            <p style={editorialStyles.paragraph}>
              There are other Home Advantage options with different rules. Ask which version the lender is showing you and what happens to the balance if you move sooner than planned. <a href="https://heretohome.org/downpayment-assistance/" style={editorialStyles.link}>See the Commission’s assistance options</a>.
            </p>

            <h2 style={editorialStyles.heading}>Opportunity: Ask which first mortgage goes with it</h2>

            <p style={editorialStyles.paragraph}>
              The Commission’s need-based Opportunity assistance is a separate deferred loan paired with a House Key Opportunity first mortgage. Income limits and other requirements apply. The Commission <a href="https://heretohome.org/blog/income-limit-changes-for-downpayment-assistance-habitat-clt-programs/" style={editorialStyles.link}>updated its limits in June 2026</a>. I’d have a participating lender pull the current Snohomish County figures for your household rather than rule yourself in or out based on an old number.
            </p>

            <h2 style={editorialStyles.heading}>Covenant: A different kind of eligibility</h2>

            <p style={editorialStyles.paragraph}>
              The <a href="https://heretohome.org/faqs-covenant/" style={editorialStyles.link}>Covenant Homeownership Program</a> offers eligible first-time buyers a 0% loan for down payment and closing costs. It was created in response to Washington’s history of housing discrimination. The program has specific requirements for income, first-time buyer status and family history. Some borrowers can qualify for forgiveness after five years if they meet additional conditions. Ask about those conditions up front rather than assuming the loan will be forgiven.
            </p>

            <p style={editorialStyles.paragraph}>
              Ask which Commission-approved homebuyer class to take and when. I’d put that on the list before you start making offers.
            </p>

            <h2 style={editorialStyles.heading}>Ask for the cash-to-close number twice</h2>

            <p style={editorialStyles.paragraph}>
              Have the lender show you a standard loan and an assistance option side by side. For each one, I’d want to know the monthly payment, how much cash you’d need at closing, and when you’d have to repay the assistance.
            </p>

            <p style={editorialStyles.paragraph}>
              A seller credit is something we may be able to negotiate separately. It can help with eligible costs, but your lender needs to confirm how much you can use.
            </p>

            <p style={editorialStyles.paragraph}>
              If this is your first pass at the numbers, <Link href="/blog/buying-a-home-snohomish-county-steps" style={editorialStyles.link}>here’s the order I’d follow to buy a home in Snohomish County</Link>. If you’d rather talk it through, <Link href="/buyers" style={editorialStyles.link}>I can point you toward a lender who works with these programs</Link>. You don’t need the whole plan worked out before you call.
            </p>

            <p style={editorialStyles.paragraph}>
              I’m a real estate broker, not a lender. Program rules and availability can change. Confirm current terms with the Commission and a participating lender before budgeting around these programs.
            </p>

            <div style={styles.ctaBox}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', marginBottom: '8px' }}>
                Not sure what you could qualify for?
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', opacity: 0.85 }}>
                I can point you toward a lender who works with these programs and help you figure out what to ask.
              </p>
              <Link href="/buyers" style={styles.ctaButton}>
                Start the conversation
              </Link>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', marginTop: '16px', opacity: 0.85 }}>
                Or call or text me directly: <a href="tel:+14252509422" style={{ color: 'var(--color-cream)' }}>425-250-9422</a>
              </p>
            </div>
          </div>
        </article>

        <FAQSection title="Down payment assistance: quick answers" faqs={faqs} backgroundColor="var(--color-cream)" />
      </main>
      <Footer />
    </>
  );
}
