import React, { useState, useEffect, useRef } from 'react';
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
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      onClose(); // Close modal after navigating
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="search-modal-overlay" 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.8)', // Dark overlay
        zIndex: 1002, // Higher than header
        display: 'flex',
        alignItems: 'flex-start', // Position search bar at the top
        justifyContent: 'center',
        paddingTop: '60px', // Space from top
      }}
      onClick={onClose} // Close on backdrop click
    >
      <div 
        className="search-modal-content" 
        style={{
          width: '90%',
          maxWidth: '600px',
          background: 'white', // Search bar background
          borderRadius: '8px',
          padding: '10px 15px',
          display: 'flex',
          alignItems: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on content
      >
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', width: '100%' }}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flexGrow: 1,
              border: 'none',
              outline: 'none',
              fontSize: '18px',
              padding: '8px',
              background: 'transparent', // Match parent background
              color: '#333',
            }}
          />
          <button 
            type="submit" 
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}
            aria-label="Submit search"
          >
            <Icon icon="mdi:magnify" fontSize={24} style={{ color: '#555' }} />
          </button>
        </form>
        <button 
          onClick={onClose} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '10px', padding: '8px' }}
          aria-label="Close search"
        >
          <Icon icon="mdi:close" fontSize={28} style={{ color: '#555' }} />
        </button>
      </div>
    </div>
  );
}