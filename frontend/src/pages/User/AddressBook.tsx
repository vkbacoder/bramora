import { Icon } from '@iconify/react';

// This is a placeholder. You'd have an "Add New Address" form/modal
const handleAddAddress = () => {
  alert("Open 'Add Address' modal...");
};

export default function AddressBook() {
  return (
    <div className="address-book">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 700 }}>
          Address Book
        </h2>
        <button 
          onClick={handleAddAddress}
          style={{
            padding: '10px 16px',
            background: '#059669',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Icon icon="mdi:plus" fontSize={20} />
          Add New Address
        </button>
      </div>
      
      {/* List of Addresses */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        
        {/* Dummy Address Card */}
        <div style={{ border: '1px solid #059669', background: '#f0fdf4', padding: '20px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '18px' }}>Home</strong>
            <span style={{ background: '#059669', color: 'white', fontSize: '12px', padding: '4px 8px', borderRadius: '4px' }}>
              Default
            </span>
          </div>
          <p style={{ marginTop: '16px', color: '#555', lineHeight: 1.6 }}>
            123 Main St<br />
            Anytown, CA 12345<br />
            United States
          </p>
          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, color: '#059669' }}>Edit</button>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, color: '#ef4444' }}>Delete</button>
          </div>
        </div>

        {/* Placeholder for no addresses */}
        {/* <div style={{ background: '#f9f9f9', padding: '40px', borderRadius: '8px', textAlign: 'center', border: '1px dashed #ddd' }}>
          <p style={{ fontSize: '18px', color: '#555' }}>
            You have no saved addresses.
          </p>
        </div>
        */}

      </div>
    </div>
  );
}