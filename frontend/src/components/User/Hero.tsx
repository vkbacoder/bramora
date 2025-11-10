import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="bg-green-50 py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Left Content (Text) */}
        <div className="md:col-span-5">
          <span className="text-sm font-medium text-green-700 bg-green-200 px-3 py-1 rounded-full">
            100% Secure delivery
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 my-4">
            Our Garden's Most
            <br />
            Favorite Food
          </h1>
          <Link
            to="/shop"
            className="inline-block bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors"
          >
            Shop Now
          </Link>
        </div>

        {/* Center Image (Person) */}
        <div className="md:col-span-4 flex justify-center">
                  </div>

        {/* Right Boxes */}
        <div className="md:col-span-3 flex flex-col gap-6">
          <div className="bg-white p-4 rounded-lg shadow-lg flex items-center gap-4">
                        <div>
              <h4 className="font-semibold text-lg text-gray-800">Healthy Organic Food</h4>
              <Link to="/shop" className="text-sm text-green-600 font-medium">
                Shop Now
              </Link>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-lg flex items-center gap-4">
                        <div>
              <h4 className="font-semibold text-lg text-gray-800">Fresh Organic Food</h4>
              <Link to="/shop" className="text-sm text-green-600 font-medium">
                Shop Now
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}