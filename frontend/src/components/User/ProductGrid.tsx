import { Link } from 'react-router-dom';
// You'll need an icon for the stars
// import { StarIcon } from '../../icons';

// Dummy data for products
const products = [
  { id: 1, name: 'Seasoned Carrot', price: '$10.00', img: 'product1.png', rating: 5 },
  { id: 2, name: 'Lemon/Lime Slices', price: '$8.00', img: 'product2.png', rating: 4 },
  { id: 3, name: 'Seasoned Mint', price: '$12.00', img: 'product3.png', rating: 5 },
  { id: 4, name: 'Broccoli', price: '$9.00', img: 'product4.png', rating: 5 },
  { id: 5, name: 'Seasoned Banal', price: '$11.00', img: 'product5.png', rating: 4 },
  { id: 6, name: 'Seasoned Carrot', price: '$10.00', img: 'product6.png', rating: 5 },
  { id: 7, name: 'Lemon Meline', price: '$7.00', img: 'product7.png', rating: 3 },
  { id: 8, name: 'Seasoned Tomatoes', price: '$13.00', img: 'product8.png', rating: 5 },
];

export default function ProductGrid() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        
        {/* Header and Filters */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Popular Products</h2>
          <div className="flex justify-center gap-6 mt-6">
            <button className="font-medium text-green-600 border-b-2 border-green-600">
              All
            </button>
            <button className="font-medium text-gray-500 hover:text-green-600">
              Vegetables
            </button>
            <button className="font-medium text-gray-500 hover:text-green-600">
              Fruits
            </button>
            <button className="font-medium text-gray-500 hover:text-green-600">
              Nuts
            </button>
            <button className="font-medium text-gray-500 hover:text-green-600">
              Meat
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="product-card border border-gray-200 rounded-lg shadow-sm text-center p-4 transition-shadow hover:shadow-md"
            >
              <Link to={`/product/${product.id}`}>
                              </Link>
              <div className="flex justify-center text-yellow-500 my-2">
                {/* Add star rating logic here */}
                <span>⭐⭐⭐⭐⭐</span>
              </div>
              <h3 className="font-semibold text-lg text-gray-800">
                <Link to={`/product/${product.id}`}>{product.name}</Link>
              </h3>
              <p className="text-gray-900 font-bold mt-1">{product.price}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}