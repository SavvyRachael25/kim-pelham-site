import Image from 'next/image';

export default function SocialProof() {
  return (
    <section
      style={{
        width: '100%',
        backgroundColor: '#FFFFFF',
        padding: '40px 24px',
        borderTop: '1px solid #E8E3DA',
        borderBottom: '1px solid #E8E3DA',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '40px',
          flexWrap: 'wrap',
        }}
      >
        {/* Zillow Reviews */}
        <a
          href="https://www.zillow.com/profile/kimpelham"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none', textAlign: 'center' }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '16px',
              fontWeight: 600,
              color: '#2C2C2C',
              margin: '0 0 4px 0',
            }}
          >
            Read reviews
          </p>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              color: '#595959',
              margin: 0,
            }}
          >
            Zillow
          </p>
        </a>

        {/* Google Reviews */}
        <a
          href="https://www.google.com/search?q=pelham+group+nw"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none', textAlign: 'center' }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '16px',
              fontWeight: 600,
              color: '#2C2C2C',
              margin: '0 0 4px 0',
            }}
          >
            Read reviews
          </p>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              color: '#595959',
              margin: 0,
            }}
          >
            Google
          </p>
        </a>

        {/* Best of SnoCo Badge */}
        <div style={{ textAlign: 'center' }}>
          <Image
            src="/images/best-of-snoco-2024-no-background.png"
            alt="Best of Snohomish County 2024"
            width={100}
            height={100}
            style={{ objectFit: 'contain' }}
          />
        </div>

        {/* Best of Zillow Badge */}
        <div style={{ textAlign: 'center' }}>
          <Image
            src="/images/best-of-zillow-portrait.jpg"
            alt="Best of Zillow"
            width={100}
            height={100}
            style={{ objectFit: 'contain', borderRadius: '4px' }}
          />
        </div>
      </div>
    </section>
  );
}
