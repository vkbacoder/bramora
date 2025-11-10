import { Link } from 'react-router-dom';

// Dummy data for categories
const categories = [
  { name: 'Vegetables', img: 'vegetables.png', link: '/shop/vegetables' },
  { name: 'Fish Meat', img: 'fish.png', link: '/shop/fish' },
  { name: 'Carrots', img: 'carrots.png', link: '/shop/carrots' },
  { name: 'Apples', img: 'apples.png', link: '/shop/apples' },
  { name: 'Eggs', img: 'eggs.png', link: '/shop/eggs' },
  { name: 'Meat', img: 'meat.png', link: '/shop/meat' },
];

export default function CategoryList() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Top Categories</h2>
          <div className="flex gap-2">
            {/* You can wire these up to a carousel library like Swiper.js */}
            <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">
              &larr;
            </button>
            <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">
              &rarr;
            </button>
          </div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link
              to={category.link}
              key={category.name}
              className="block text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow"
            >
                            <h4 className="font-semibold text-lg text-gray-800 mt-4">
                {category.name}
              </h4>
            </Link>
          ))}
        </div>
        
      </div>
    </section>
  );
}