import { useState } from 'react';
import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Navigate to a search results page
      navigate(`/search?q=${searchTerm}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="mx-auto flex w-full max-w-lg">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search for products..."
        className="flex-grow rounded-l-lg border border-gray-300 bg-white
                   p-3 text-base text-gray-900 outline-none
                   focus:border-green-500 focus:ring-1 focus:ring-green-500
                   dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
      />
      <button
        type="submit"
        className="flex cursor-pointer items-center rounded-r-lg border-none
                   bg-green-600 px-5 text-white transition-colors
                   hover:bg-green-700"
      >
        <Icon icon="mdi:search" fontSize={24} />
      </button>
    </form>
  );
}