import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

export default function UserFooter() {
  return (
    <footer className="user-footer bg-gray-900 px-5 py-10 text-white dark:bg-gray-950">
      <div className="container mx-auto grid grid-cols-1 gap-8 md:grid-cols-4">
        
        {/* Logo & Socials */}
        <div className="md:col-span-1">
          <h1 className="text-2xl font-extrabold">Bramora</h1>
          <p className="mt-2 text-sm text-gray-300">
            The best products for your family.
          </p>
          {/* Add social icons */}
          <div className="mt-4 flex gap-4">
            <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-white">
              <Icon icon="mdi:facebook" fontSize={24} />
            </a>
            <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-white">
              <Icon icon="mdi:twitter" fontSize={24} />
            </a>
            <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-white">
              <Icon icon="mdi:instagram" fontSize={24} />
            </a>
          </div>
        </div>
        
        {/* Quick Links */}
        <div>
          <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
          <ul className="list-none space-y-2 p-0">
            <li>
              <Link to="/about" className="text-gray-300 hover:text-white hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link to="/blog" className="text-gray-300 hover:text-white hover:underline">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-300 hover:text-white hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        
        {/* Shop Links */}
        <div>
          <h4 className="mb-4 text-lg font-semibold">Shop</h4>
          <ul className="list-none space-y-2 p-0">
            <li>
              <Link to="/profile" className="text-gray-300 hover:text-white hover:underline">
                My Account
              </Link>
            </li>
            <li>
              <Link to="/cart" className="text-gray-300 hover:text-white hover:underline">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="text-gray-300 hover:text-white hover:underline">
                Wishlist
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h4 className="mb-4 text-lg font-semibold">Contact Us</h4>
          <p className="text-gray-300">123 Main St, Anytown, USA</p>
          <p className="text-gray-300">+1 234-567-890</p>
        </div>

      </div>
    </footer>
  );
}