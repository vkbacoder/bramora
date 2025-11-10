import Hero from '../../components/User/Hero';
import CategoryList from '../../components/User/CategoryList';
import ProductGrid from '../../components/User/ProductGrid';
import DealsOfTheWeek from '../../components/User/DealsOfTheWeek';
// Import other components as you build them
// import WhatWeOffer from '../../components/User/WhatWeOffer';
// import ClientTestimonials from '../../components/User/ClientTestimonials';

export default function HomePage() {
  return (
    <div className="homepage">
      <Hero />
      <CategoryList />
      {/* <WhatWeOffer />  <-- You can add this next */}
      <ProductGrid />
      <DealsOfTheWeek />
      {/* <ClientTestimonials /> */}
      {/* <LatestNews /> */}
    </div>
  );
}