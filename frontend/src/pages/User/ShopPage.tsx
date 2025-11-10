import ProductCard, { Product } from '../../components/User/ProductCard';
import SearchBar from '../../components/User/SearchBar';

// Dummy data for now
const dummyProducts: Product[] = [
  { id: 1, name: 'Seasoned Carrot', price: 10.00, imageUrl: '/images/products/1.png', rating: 5 },
  { id: 2, name: 'Lemon/Lime Slices', price: 8.00, imageUrl: '/images/products/2.png', rating: 4 },
  { id: 3, name: 'Seasoned Mint', price: 12.00, imageUrl: '/images/products/3.png', rating: 5 },
  { id: 4, name: 'Broccoli', price: 9.00, imageUrl: '/images/products/4.png', rating: 5 },
  { id: 5, name: 'Organic Oranges', price: 11.00, imageUrl: '/images/products/5.png', rating: 4 },
  { id: 6, name: 'Avocado', price: 10.00, imageUrl: '/images/products/6.png', rating: 5 },
  { id: 7, name: 'Fresh Lemon', price: 7.00, imageUrl: '/images/products/7.png', rating: 3 },
  { id: 8, name: 'Red Tomatoes', price: 13.00, imageUrl: '/images/products/8.png', rating: 5 },
];

export default function ProductListPage() {
  return (
    <div className="product-list-page">
      {/* 1. Page Header & Search */}
      <div style={{ padding: '40px 20px', background: '#f9f9f9', textAlign: 'center' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '20px' }}>Shop</h1>
        <SearchBar />
      </div>

      <div className="container" style={{ display: 'flex', padding: '40px 20px', gap: '30px' }}>
        {/* 2. Filter Sidebar */}
        <aside style={{ width: '280px', flexShrink: 0 }}>
          <h3 style={{ fontSize: '20px', fontWeight: 600, borderBottom: '1px solid #eee', paddingBottom: '12px' }}>Categories</h3>
          <ul style={{ listStyle: 'none', padding: '12px 0' }}>
            <li style={{ padding: '8px 0' }}><a href="#">Vegetables</a></li>
            <li style={{ padding: '8px 0' }}><a href="#">Fruits</a></li>
            <li style={{ padding: '8px 0' }}><a href="#">Meat</a></li>
            <li style={{ padding: '8px 0' }}><a href="#">Nuts</a></li>
          </ul>

          <h3 style={{ fontSize: '20px', fontWeight: 600, borderBottom: '1px solid #eee', paddingBottom: '12px', marginTop: '20px' }}>Filter by Price</h3>
          <div style={{ padding: '12px 0' }}>
            <input type="range" min="0" max="100" style={{ width: '100%' }} />
            <p>Price: $0 - $100</p>
          </div>
        </aside>

        {/* 3. Product Grid */}
        <main style={{ flexGrow: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
            {dummyProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}