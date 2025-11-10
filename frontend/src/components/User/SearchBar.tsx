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
    <form onSubmit={handleSearch} style={{ display: 'flex', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search for products..."
        style={{
          flexGrow: 1,
          padding: '12px 16px',
          fontSize: '16px',
          border: '1px solid #ccc',
          borderRadius: '8px 0 0 8px',
          outline: 'none',
        }}
      />
      <button
        type="submit"
        style={{
          padding: '0 20px',
          border: 'none',
          background: '#059669' /* green-600 */,
          color: 'white',
          cursor: 'pointer',
          borderRadius: '0 8px 8px 0',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Icon icon="mdi:search" fontSize={24} />
      </button>
    </form>
  );
}