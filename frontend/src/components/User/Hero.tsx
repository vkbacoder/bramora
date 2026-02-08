import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="bg-green-50 py-16 dark:bg-gray-800">
      <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 md:grid-cols-12">
        
        {/* Left Content (Text) */}
        <div className="md:col-span-5">
          <span className="rounded-full bg-green-200 px-3 py-1 text-sm font-medium text-green-700 dark:bg-green-900 dark:text-green-300">
            100% Secure delivery
          </span>
          <h1 className="my-4 text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
            Our Garden's Most
            <br />
            Favorite Food
          </h1>
          <Link
            to="/shop"
            className="inline-block rounded-lg bg-green-600 px-6 py-3 font-bold text-white transition-colors hover:bg-green-700"
          >
            Shop Now
          </Link>
        </div>

        {/* Center Image (Person) */}
        <div className="flex justify-center md:col-span-4">
          <div className="relative flex h-80 w-60 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
             <img 
               src="/images/hero/hero-image.png" 
               alt="Hero" 
               className="absolute bottom-0 max-h-96 w-auto object-contain drop-shadow-xl"
             />
          </div>
        </div>

        {/* Right Boxes */}
        <div className="flex flex-col gap-6 md:col-span-3">
          <div className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-lg transition-transform hover:-translate-y-1 dark:bg-gray-700">
            <img 
              src="/images/product/product-01.jpg" 
              alt="Healthy Food"
              className="h-16 w-16 flex-shrink-0 rounded-full object-cover border-2 border-green-100"
            />
            <div>
              <h4 className="font-semibold text-lg text-gray-800 dark:text-white">
                Healthy Organic Food
              </h4>
              <Link to="/shop" className="text-sm font-medium text-green-600 dark:text-green-400 hover:underline">
                Shop Now
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-lg transition-transform hover:-translate-y-1 dark:bg-gray-700">
            <img 
              src="/images/product/product-02.jpg" 
              alt="Fresh Food"
              className="h-16 w-16 flex-shrink-0 rounded-full object-cover border-2 border-green-100"
            />
            <div>
              <h4 className="font-semibold text-lg text-gray-800 dark:text-white">
                Fresh Organic Food
              </h4>
              <Link to="/shop" className="text-sm font-medium text-green-600 dark:text-green-400 hover:underline">
                Shop Now
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}