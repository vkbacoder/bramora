
export default function OrderHistory() {
  return (
    <div className="order-history">
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '20px' }}>
        Order History
      </h2>
      <div style={{ background: '#f9f9f9', padding: '40px', borderRadius: '8px', textAlign: 'center', border: '1px dashed #ddd' }}>
        <p style={{ fontSize: '18px', color: '#555' }}>
          You have not placed any orders yet.
        </p>
      </div>
    </div>
  );
}