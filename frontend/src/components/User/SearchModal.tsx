import { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus on the input when the modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Use a short delay to ensure the modal is fully transitioned
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      onClose(); // Close modal after navigating
      setSearchTerm(''); // Clear search
    }
  };

  return (
    <div 
      className={`
        fixed inset-0 z-[1002] flex items-start justify-center bg-black/80 p-5 pt-20
        transition-opacity duration-300 ease-out
        ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `}
      onClick={onClose} // Close on backdrop click
    >
      <div 
        className="flex w-full max-w-2xl items-center rounded-lg bg-white
                   p-3 shadow-2xl dark:bg-gray-800"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on content
      >
        <form onSubmit={handleSearchSubmit} className="flex w-full">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-grow border-none bg-transparent p-2 text-lg
                       text-gray-900 outline-none focus:ring-0
                       dark:text-white dark:placeholder-gray-400"
          />
          <button 
            type="submit" 
            className="cursor-pointer p-2 text-gray-600 dark:text-gray-400"
            aria-label="Submit search"
          >
            <Icon icon="mdi:magnify" fontSize={24} />
          </button>
        </form>
        <button 
          onClick={onClose} 
          className="ml-2 cursor-pointer p-2 text-gray-600 dark:text-gray-400"
          aria-label="Close search"
        >
          <Icon icon="mdi:close" fontSize={28} />
        </button>
      </div>
    </div>
  );
}