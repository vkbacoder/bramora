import { useState } from "react";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { MoreDotIcon } from "../../../icons";

// 1. Define a type for our top products
type Product = {
  name: string;
  category: string;
  sold: number;
  image: string;
};

// 2. Create dummy data for top products
const topProducts: Product[] = [
  {
    name: "Fresh Carrots",
    category: "Vegetables",
    sold: 120,
    image: "/images/product-placeholder.png", // Replace with a real image path
  },
  {
    name: "Organic Apples",
    category: "Fruits",
    sold: 98,
    image: "/images/product-placeholder.png",
  },
  {
    name: "Chicken Breast",
    category: "Meat",
    sold: 74,
    image: "/images/product-placeholder.png",
  },
  {
    name: "Almonds",
    category: "Nuts",
    sold: 55,
    image: "/images/product-placeholder.png",
  },
];

export default function TopProductsCard() {
  const [isOpen, setIsOpen] = useState(false);

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6">
      {/* 3. Update Header */}
      <div className="flex justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Top Selling Products
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            Your best-selling items this month
          </p>
        </div>
        <div className="relative inline-block">
          <button className="dropdown-toggle" onClick={toggleDropdown}>
            <MoreDotIcon className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 size-6" />
          </button>
          <Dropdown
            isOpen={isOpen}
            onClose={closeDropdown}
            className="w-40 p-2"
          >
            <DropdownItem
              onItemClick={closeDropdown}
              className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
            >
              View More
            </DropdownItem>
            <DropdownItem
              onItemClick={closeDropdown}
              className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
            >
              Delete
            </DropdownItem>
          </Dropdown>
        </div>
      </div>

      {/* 4. Map Section is Removed */}
      {/* <div className="..."><CountryMap /></div> */}

      {/* 5. Update List Section (replaces country list) */}
      <div className="mt-6 space-y-5">
        {topProducts.map((product) => (
          <div key={product.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 items-center overflow-hidden rounded-lg">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-theme-sm dark:text-white/90">
                  {product.name}
                </p>
                <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                  {product.category}
                </span>
              </div>
            </div>

            <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
              {product.sold} Sold
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}