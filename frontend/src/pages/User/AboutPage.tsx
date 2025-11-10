
// You can create these as separate components in /components/User/About/ if you prefer
const MissionSection = () => (
  <section style={{ padding: '60px 20px', background: '#f9f9f9' }}>
    <div className="container" style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
      <span style={{ color: '#059669', fontWeight: 600 }}>Our Mission</span>
      <h2 style={{ fontSize: '36px', fontWeight: 700, margin: '16px 0' }}>
        Bringing the Farm to Your Table
      </h2>
      <p style={{ fontSize: '18px', color: '#555', lineHeight: 1.7 }}>
        At Brahmos, we believe in the power of fresh, local food. Our mission is to
        connect our community directly with the hardworking local farmers who grow
        our food. We are passionate about providing you with the freshest,
        highest-quality produce while supporting a sustainable local food economy.
      </p>
    </div>
  </section>
);

const OurStorySection = () => (
  <section style={{ padding: '60px 20px', display: 'flex', alignItems: 'center', gap: '40px', maxWidth: '1200px', margin: '0 auto' }}>
    <div style={{ flex: 1 }}>
      
    </div>
    <div style={{ flex: 1 }}>
      <h3 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '20px' }}>
        From Local Farmers, With Care
      </h3>
      <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '16px' }}>
        We partner directly with a network of dedicated local farmers who share
        our commitment to quality and sustainability. By sourcing our products
        from farms in our region, we can ensure that everything you buy is picked
        at its peak freshness, often just hours before it reaches your door.
      </p>
      <p style={{ color: '#555', lineHeight: 1.7 }}>
        This direct-from-the-farm model not only guarantees you the best-tasting
        produce but also supports our local agricultural community, reducing
        food miles and ensuring a smaller environmental footprint.
      </p>
    </div>
  </section>
);

const QualitySection = () => (
  <section style={{ padding: '60px 20px', background: '#f0fdf4' /* green-50 */, display: 'flex', alignItems: 'center', gap: '40px', maxWidth: '1200px', margin: '0 auto' }}>
    <div style={{ flex: 1 }}>
      <h3 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '20px' }}>
        Our Unwavering Commitment to Quality
      </h3>
      <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '16px' }}>
        Quality isn't just a word for us; it's our promise. We have a rigorous
        quality assurance process. Every item is hand-inspected by our team
        before it is packed.
      </p>
      <ul style={{ listStyle: 'none', paddingLeft: 0, color: '#555', lineHeight: 1.8 }}>
        <li style={{ padding: '4px 0' }}>✔️ **Freshness Check:** All produce is inspected for freshness, ripeness, and flavor.</li>
        <li style={{ padding: '4px 0' }}>✔️ **Local Sourcing:** We prioritize products from local farmers we know and trust.</li>
        <li style={{ padding: '4px 0' }}>✔️ **Safe Handling:** Our team follows strict hygiene protocols to ensure your food is safe.</li>
      </ul>
    </div>
    <div style={{ flex: 1 }}>
      
    </div>
  </section>
);

export default function AboutPage() {
  return (
    <div className="about-us-page">
      <MissionSection />
      <OurStorySection />
      <QualitySection />
      {/* You can add more sections here, like "Meet Our Farmers" or "Our Team" */}
    </div>
  );
}