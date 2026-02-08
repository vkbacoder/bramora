import { Link } from 'react-router-dom';

// Dummy data for categories
const categories = [
  { name: 'Vegetables', img: '/images/product/product-01.jpg', link: '/shop?category=Vegetables' },
  { name: 'Fish Meat', img: '/images/product/product-02.jpg', link: '/shop?category=Fish%20Meat' },
  { name: 'Carrots', img: '/images/product/product-03.jpg', link: '/shop?category=Carrots' },
  { name: 'Apples', img: '/images/product/product-04.jpg', link: '/shop?category=Apples' },
  { name: 'Eggs', img: '/images/product/product-05.jpg', link: '/shop?category=Eggs' },
  { name: 'Meat', img: '/images/product/product-06.jpg', link: '/shop?category=Meat' },
];

export default function CategoryList() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Top Categories
          </h2>
          <div className="flex gap-2">
            {/* You can wire these up to a carousel library like Swiper.js */}
            <button className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700">
              &larr;
            </button>
            <button className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700">
              &rarr;
            </button>
          </div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((category) => (
            <Link
              to={category.link}
              key={category.name}
              className="block rounded-lg bg-gray-50 p-6 text-center shadow-sm transition-shadow hover:shadow-lg dark:bg-gray-700 dark:hover:bg-gray-600"
            >
              {/* Image Placeholder */}
              {/* Image */}
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-200 text-sm text-gray-500 dark:bg-gray-500 dark:text-gray-200 overflow-hidden">
                <img 
                  src={category.img} 
                  alt={category.name} 
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=No+Img';
                  }}
                />
              </div>
              <h4 className="mt-4 text-lg font-semibold text-gray-800 dark:text-white">
                {category.name}
              </h4>
            </Link>
          ))}
        </div>
        
      </div>
    </section>
  );
}