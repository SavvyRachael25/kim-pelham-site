'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';
import TextMeAsk from '@/components/TextMeAsk';

/*
  Buyer education, written 2026-10-01 at Rachael's direction ("buyer assumable
  loans - education"). The idea is Kim's own, from her Oct 1 email: "mobile home
  buyer to condo to home, buy with assumable loan pay less than rent."

  Every lending fact here was verified 2026-10-01 against multiple independent
  sources: FHA, VA and USDA are assumable, conventional conforming loans are not
  (due-on-sale clause), a non-veteran may assume a VA loan but the seller's
  entitlement stays tied unless a veteran substitutes, and the buyer must cover
  the gap between balance and price.

  The payment figures are LABELLED ILLUSTRATIVE on purpose. They are not a real
  deal and must not be presented as one.

  PENDING KIM: she closed an assumption at 4048 37th Ave S, Seattle on
  2026-09-30. The real numbers are better than any example, but publishing them
  needs her confirmation of the loan type, the assumed rate, the balance, how the
  buyer covered the gap, and whether the clients are comfortable. Until then this
  post carries no claim about that deal. See Kim/assumable-4048-questions.md.
*/

const editorialStyles = {
  paragraph: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px' },
  heading: { fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 400, color: 'var(--color-forest)', margin: '48px 0 20px' },
  list: { fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--color-text)', lineHeight: 1.8, marginBottom: '24px', paddingLeft: '1.5rem', listStyleType: 'revert' },
  item: { marginBottom: '10px' },
  link: { color: 'var(--color-forest)', textDecoration: 'underline', textUnderlineOffset: '3px' },
};

export default function AssumableMortgagePage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <InnerHero
          title="Can I take over the seller’s mortgage in Washington?"
          subtitle="By Kim Pelham · October 1, 2026 · 3 min read"
          image="/images/kim-with-client-on-couch.jpg"
          imageAlt="Kim Pelham talking with a client at home"
        />

        <article style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            <p style={editorialStyles.paragraph}>
              If you’re looking at a house and wishing you could get the seller’s mortgage rate instead of today’s, it’s worth asking whether their loan can be assumed. On some homes, it can. But the first number I’d look at isn’t the interest rate. It’s what the seller still owes.
            </p>

            <h2 style={editorialStyles.heading}>Start with the kind of loan</h2>

            <p style={editorialStyles.paragraph}>
              Some <a href="https://www.hud.gov/sites/default/files/OCHCO/documents/40001-hsgh-Update-17.pdf" style={editorialStyles.link}>FHA</a>, <a href="https://www.vba.va.gov/pubs/forms/VBA-26-10291-ARE.pdf" style={editorialStyles.link}>VA</a> and <a href="https://www.rd.usda.gov/media/file/download/3555-1chapter17.pdf" style={editorialStyles.link}>USDA</a> loans can be assumed with approval. The loan terms and program rules matter, and you’ll generally need to qualify. Most conventional mortgages aren’t assumable in an ordinary sale. Rather than guess from the listing, ask the seller’s loan servicer, the company that collects the payments, to confirm.
            </p>

            <p style={editorialStyles.paragraph}>
              An assumption lets you take over the remaining balance on an eligible mortgage. It doesn’t cover the rest of the purchase price, and it doesn’t start the loan over with a fresh 30-year term.
            </p>

            <h2 style={editorialStyles.heading}>Work out what you need to bring</h2>

            <p style={editorialStyles.paragraph}>
              Say the home costs $650,000 and the seller owes $350,000. That leaves $300,000 to cover. If you bring $130,000 and your lenders allow you to finance the rest separately, you still need a $170,000 second loan. You’ll want to be comfortable with both payments.
            </p>

            <p style={editorialStyles.paragraph}>
              Here’s an example using hypothetical rates, not quotes:
            </p>

            <ul style={editorialStyles.list}><li style={editorialStyles.item}>Borrow $520,000 at 7.28% for 30 years: about <strong>$3,558 a month</strong> in principal and interest.</li><li style={editorialStyles.item}>Assume a $350,000 balance at 3.25% with 30 years left and pay the $300,000 difference in cash: about <strong>$1,523 a month</strong> in principal and interest.</li><li style={editorialStyles.item}>Assume that same loan and finance $170,000 of the difference at 8% for 20 years: about <strong>$2,945 a month</strong> in combined principal and interest, with $130,000 cash toward the price.</li></ul>

            <p style={editorialStyles.paragraph}>
              That doesn’t include taxes, insurance, mortgage insurance, association dues or closing costs. A real assumed loan may have fewer years left. Ask for the actual remaining term, whether a second loan is allowed, and a side-by-side comparison that includes cash to close.
            </p>

            <h2 style={editorialStyles.heading}>If the seller has a VA loan, ask early</h2>

            <p style={editorialStyles.paragraph}>
              A qualified buyer doesn’t have to be a veteran to assume a VA loan. But releasing the seller from liability and restoring their VA entitlement are separate things. Without an approved substitution by an eligible buyer with sufficient entitlement, the seller’s entitlement can stay tied to that loan until it’s paid off. That can affect the seller’s next purchase. <a href="https://www.vba.va.gov/pubs/forms/VBA-26-10291-ARE.pdf" style={editorialStyles.link}>The VA explains the difference in its assumption disclosure</a>.
            </p>

            <h2 style={editorialStyles.heading}>How I’d go looking</h2>

            <p style={editorialStyles.paragraph}>
              Some listings mention an assumable loan. Plenty don’t say anything either way. Once you have a budget, send me the houses you’re looking at. I’d ask the listing agent what kind of loan the seller has and whether they’re open to an assumption. Then we can ask the servicer what they need and how long it could take.
            </p>

            <p style={editorialStyles.paragraph}>
              And a good rate won’t fix a roof. If the house needs work, get that looked at separately before you write the offer. If upfront cash is the sticking point, read my <Link href="/blog/down-payment-assistance-snohomish-county" style={editorialStyles.link}>down payment assistance guide</Link>, then ask a participating lender what can actually be combined. Don’t count on assistance to cover an equity gap.
            </p>

            <p style={editorialStyles.paragraph}>
              I’m a real estate broker, not a lender. Confirm eligibility, fees, timing and terms with the servicer and your lender.
            </p>

            <TextMeAsk
              page="assumable-mortgage"
              question="Wondering whether a home has an assumable loan? Send me the listing and let’s see what the servicer can confirm."
            />

          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
