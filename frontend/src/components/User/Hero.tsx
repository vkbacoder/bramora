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
          {/* Placeholder for your image */}
          <div className="flex h-80 w-60 items-center justify-center rounded-lg bg-gray-200 text-gray-500 dark:bg-gray-700">
            
          </div>
        </div>

        {/* Right Boxes */}
        <div className="flex flex-col gap-6 md:col-span-3">
          <div className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-lg dark:bg-gray-700">
            {/* Placeholder for image */}
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-gray-600">
              [Img]
            </div>
            <div>
              <h4 className="font-semibold text-lg text-gray-800 dark:text-white">
                Healthy Organic Food
              </h4>
              <Link to="/shop" className="text-sm font-medium text-green-600 dark:text-green-400">
                Shop Now
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-lg dark:bg-gray-700">
            {/* Placeholder for image */}
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-gray-600">
              [Img]
            </div>
            <div>
              <h4 className="font-semibold text-lg text-gray-800 dark:text-white">
                Fresh Organic Food
              </h4>
              <Link to="/shop" className="text-sm font-medium text-green-600 dark:text-green-400">
                Shop Now
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}