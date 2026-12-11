'use client';

import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import InnerHero from '@/components/InnerHero';
import FAQSection from '@/components/FAQSection';
import Link from 'next/link';

interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const services: Service[] = [
  { id: 1, icon: "T", title: "Talk through the move", description: "Tell me what you’re considering, even if you don’t know where you’d go next." },
  { id: 2, icon: "P", title: "Make a plan for the house", description: "We’ll discuss timing, what the house might sell for and which jobs are worth doing before listing." },
  { id: 3, icon: "L", title: "Prepare the listing", description: "I can help coordinate the real estate work, from getting the house ready to reviewing offers." },
  { id: 4, icon: "I", title: "Keep the right people informed", description: "Tell me who you want included. I’ll keep them up to date with your permission." },
];

interface ApproachItem {
  title: string;
  description: string;
}

const approachItems: ApproachItem[] = [
  {
    title: 'No-Cost Consultation',
    description:
      'We start with a conversation - no pressure, no obligation. We listen and understand your unique situation.',
  },
  {
    title: 'Customized Services',
    description: "We’ll write out the house decisions in the order they need to happen.",
  },
  {
    title: 'Expert Coordination',
    description:
      'I’ll coordinate the real estate work and keep you informed. For care, legal or financial questions, speak with the appropriate licensed professional.',
  },
];

interface StepItem {
  number: string;
  title: string;
  description: string;
}

const steps: StepItem[] = [
  {
    number: '01',
    title: 'Schedule Consultation',
    description:
      'Call or email to book a no-pressure conversation about your needs, timeline, and goals.',
  },
  {
    number: '02',
    title: 'Develop Your Plan',
    description:
      'Together, we create a customized roadmap addressing your specific priorities and concerns.',
  },
  {
    number: '03',
    title: 'Ongoing Support',
    description: 'I’ll keep you updated on the house and the sale, and we’ll talk through any changes to the plan.',
  },
];

export default function SeniorServicesPage() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Nav />
      <ScrollProgress />

      <InnerHero
        title="A little help with the real estate side of a bigger move."
        subtitle="Start with the house, the timeline and who you want involved."
        image="/images/kim-with-door-cropped.jpg"
        imageAlt="Senior receiving keys to new home"
      />

      {/* Intro Section */}
      <section
        style={{
          padding: '80px 20px',
          maxWidth: '900px',
          margin: '0 auto',
          width: '100%',
        }}
      >
        <p
          style={{
            fontSize: '1.125rem',
            lineHeight: 1.8,
            color: '#2C2C2C',
            fontFamily: 'var(--font-body)',
            margin: '0 0 30px 0',
            fontWeight: 300,
          }}
        >
            If the house is part of a bigger decision, we can start with what you know today and leave the rest open.
          </p>
        <p
          style={{
            fontSize: '1.125rem',
            lineHeight: 1.8,
            color: '#2C2C2C',
            fontFamily: 'var(--font-body)',
            margin: 0,
            fontWeight: 300,
          }}
        >
            If you’ve lived in a house for decades, the move starts long before you pick a list price. There are things to sort and people to talk to. You may not even know where you want to go yet. That’s an okay place to start.
          </p>
      </section>

      {/* Services Grid */}
      <section
        style={{
          padding: '80px 20px',
          backgroundColor: '#F8F5F0',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2rem',
              fontWeight: 400,
              textAlign: 'center',
              margin: '0 0 60px 0',
              color: '#2C2C2C',
              letterSpacing: '0.5px',
            }}
          >
            Our Services
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
            }}
          >
            {services.map((service) => (
              <article
                key={service.id}
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '40px',
                  borderRadius: '8px',
                  border: '1px solid #E8E3DA',
                  display: 'flex',
                  gap: '20px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08)';
                  e.currentTarget.style.borderColor = '#B8845C';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = '#E8E3DA';
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '60px',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: '#2F5233',
                    color: '#F8F5F0',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.75rem',
                    fontWeight: 400,
                  }}
                >
                  {service.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      margin: '0 0 12px 0',
                      color: '#2C2C2C',
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.95rem',
                      lineHeight: 1.6,
                      color: '#666666',
                      fontFamily: 'var(--font-body)',
                      margin: 0,
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Personalized Approach */}
      <section
        style={{
          padding: '80px 20px',
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2rem',
            fontWeight: 400,
            textAlign: 'center',
            margin: '0 0 60px 0',
            color: '#2C2C2C',
            letterSpacing: '0.5px',
          }}
        >
          Our Personalized Approach
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
          }}
        >
          {approachItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  width: '80px',
                  height: '80px',
                  backgroundColor: '#F8F5F0',
                  borderRadius: '50%',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  fontSize: '2rem',
                }}
              >
                <span aria-hidden="true" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 400, color: '#FFFFFF' }}>
                  {idx === 0 ? '01' : idx === 1 ? '02' : '03'}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  fontWeight: 400,
                  margin: '0 0 15px 0',
                  color: '#2C2C2C',
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  color: '#666666',
                  fontFamily: 'var(--font-body)',
                  margin: 0,
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Getting Started Section */}
      <section
        style={{
          padding: '80px 20px',
          backgroundColor: '#F8F5F0',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2rem',
              fontWeight: 400,
              textAlign: 'center',
              margin: '0 0 60px 0',
              color: '#2C2C2C',
              letterSpacing: '0.5px',
            }}
          >
            Getting Started
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
            }}
          >
            {steps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '40px',
                  borderRadius: '8px',
                  border: '1px solid #E8E3DA',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '15px',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2.5rem',
                    fontWeight: 400,
                    color: '#B8845C',
                    margin: 0,
                    opacity: 0.3,
                  }}
                >
                  {step.number}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    margin: '0 0 10px 0',
                    color: '#2C2C2C',
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    color: '#666666',
                    fontFamily: 'var(--font-body)',
                    margin: 0,
                  }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Connecting Line Visual (Optional) */}
          <div
            style={{
              marginTop: '40px',
              height: '4px',
              backgroundColor: '#2F5233',
              borderRadius: '2px',
              maxWidth: '200px',
              margin: '40px auto 0',
              opacity: 0.2,
            }}
          />
        </div>
      </section>

      <FAQSection
        backgroundColor="#FFFFFF"
        faqs={[
          {
            question: "What can you help with when I’m downsizing?",
            answer: "I can help you plan the real estate side: what the house may sell for, what’s worth doing before listing, and how to build a timeline that works for you.",
          },
          {
            question: "How long does it take to get ready?",
            answer: "It depends on the house, the amount you want to sort and what needs to happen next. I’d start with your move date, then work backward without assuming every job has to happen first.",
          },
          {
            question: "What should I do with furniture and belongings before listing?",
            answer: "Decide what needs to stay in the house while you’re living there, what you know you’re taking, and what can wait. If you need a mover or another specialist, ask about their services and fees directly.",
          },
          {
            question: "What should I look for in my next home?",
            answer: "I’d start with the way you use your space. Check entrances, stairs, parking, room dimensions and the route to the places you visit often. For any association rules, read the actual documents for the property.",
          },
          {
            question: "Will downsizing affect what I sell for?",
            answer: "The asking price depends on the home and the market. We’ll look at comparable sales and talk through the cost of any work before deciding what’s worth doing.",
          },
          {
            question: "Can I stay involved if I live out of town?",
            answer: "Yes, with the seller’s permission. We can agree on who gets updates and which real estate decisions need a call before anyone moves ahead.",
          },
        ]}
      />

      {/* CTA Section */}
      <section
        style={{
          padding: '80px 20px',
          backgroundColor: '#2F5233',
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(79, 101, 65, 0.3) 0%, transparent 50%), linear-gradient(135deg, #2F5233 0%, #1a3a1a 100%)',
          color: '#F8F5F0',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2.5rem',
              fontWeight: 400,
              margin: '0 0 20px 0',
              letterSpacing: '0.5px',
            }}
          >
            Ready to Get Started?
          </h2>
          <p
            style={{
              fontSize: '1.125rem',
              lineHeight: 1.6,
              margin: '0 0 40px 0',
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              opacity: 0.95,
            }}
          >
            Schedule your no-cost consultation today. Let's talk about your needs, your timeline, and how we can support you
            through this important chapter of your life.
          </p>
          <Link
            href="/contact"
            style={{
              display: 'inline-block',
              backgroundColor: '#B8845C',
              color: '#FFFFFF',
              padding: '14px 40px',
              borderRadius: '4px',
              textDecoration: 'none',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              border: '2px solid #B8845C',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#A67349';
              e.currentTarget.style.borderColor = '#A67349';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#B8845C';
              e.currentTarget.style.borderColor = '#B8845C';
            }}
          >
            Schedule Your Free Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
