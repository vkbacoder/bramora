// You can create these as separate components in /components/User/About/ if you prefer

const MissionSection = () => (
  <section className="py-16 px-6 bg-gray-50 dark:bg-gray-900">
    <div className="container max-w-4xl mx-auto text-center">
      <span className="font-semibold text-green-600 dark:text-green-400">
        Our Mission
      </span>
      <h2 className="text-3xl md:text-4xl font-bold my-4 text-gray-900 dark:text-white">
        Bringing the Farm to Your Table
      </h2>
      <p className="text-lg text-gray-600 leading-relaxed dark:text-gray-300">
        At Bramora, we believe in the power of fresh, local food. Our mission is to
        connect our community directly with the hardworking local farmers who grow
        our food. We are passionate about providing you with the freshest,
        highest-quality produce while supporting a sustainable local food economy.
      </p>
    </div>
  </section>
);

const OurStorySection = () => (
  <section className="py-16 px-6 flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
    {/* Swapped order for mobile: text first, then image */}
    <div className="flex-1">
      <h3 className="text-3xl font-bold mb-5 text-gray-900 dark:text-white">
        From Local Farmers, With Care
      </h3>
      <p className="text-gray-600 leading-relaxed mb-4 dark:text-gray-300">
        We partner directly with a network of dedicated local farmers who share
        our commitment to quality and sustainability. By sourcing our products
        from farms in our region, we can ensure that everything you buy is picked
        at its peak freshness, often just hours before it reaches your door.
      </p>
      <p className="text-gray-600 leading-relaxed dark:text-gray-300">
        This direct-from-the-farm model not only guarantees you the best-tasting
        produce but also supports our local agricultural community, reducing
        food miles and ensuring a smaller environmental footprint.
      </p>
    </div>
    <div className="flex-1 w-full">
      {/* Placeholder for an image */}
      <div className="bg-gray-200 dark:bg-gray-700 rounded-lg w-full h-80 flex items-center justify-center text-gray-500">
        
      </div>
    </div>
  </section>
);

const QualitySection = () => (
  <section className="py-16 px-6 bg-green-50 dark:bg-green-900/20 flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
    <div className="flex-1">
      <h3 className="text-3xl font-bold mb-5 text-gray-900 dark:text-white">
        Our Unwavering Commitment to Quality
      </h3>
      <p className="text-gray-600 leading-relaxed mb-6 dark:text-gray-300">
        Quality isn't just a word for us; it's our promise. We have a rigorous
        quality assurance process. Every item is hand-inspected by our team
        before it is packed.
      </p>
      <ul className="list-none p-0 text-gray-700 dark:text-gray-300 space-y-3">
        <li className="flex items-start gap-3">
          <span className="text-green-600 dark:text-green-400 font-bold text-xl mt-1">✔️</span>
          <span>
            <strong>Freshness Check:</strong> All produce is inspected for
            freshness, ripeness, and flavor.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-green-600 dark:text-green-400 font-bold text-xl mt-1">✔️</span>
          <span>
            <strong>Local Sourcing:</strong> We prioritize products from local
            farmers we know and trust.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-green-600 dark:text-green-400 font-bold text-xl mt-1">✔️</span>
          <span>
            <strong>Safe Handling:</strong> Our team follows strict hygiene
            protocols to ensure your food is safe.
          </span>
        </li>
      </ul>
    </div>
    <div className="flex-1 w-full">
      {/* Placeholder for an image */}
      <div className="bg-gray-200 dark:bg-gray-700 rounded-lg w-full h-80 flex items-center justify-center text-gray-500">
        
      </div>
    </div>
  </section>
);

export default function AboutPage() {
  return (
    // The parent div automatically gets dark mode from UserLayout.tsx
    <div className="about-us-page">
      <MissionSection />
      <OurStorySection />
      <QualitySection />
      {/* You can add more sections here, like "Meet Our Farmers" or "Our Team" */}
    </div>
  );
}