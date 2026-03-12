export default function BookingSummary({ event, seats, totalAmount, onPayment, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1.5rem' }}>Booking Summary</h2>
        
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ marginBottom: '0.5rem' }}><strong>Event:</strong> {event.title}</p>
          <p style={{ marginBottom: '0.5rem' }}><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
          <p style={{ marginBottom: '0.5rem' }}><strong>Location:</strong> {event.location}</p>
          <p style={{ marginBottom: '0.5rem' }}><strong>Selected Seats:</strong> {seats.join(', ')}</p>
          <p style={{ marginBottom: '0.5rem' }}><strong>Number of Tickets:</strong> {seats.length}</p>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            <strong>Total Amount:</strong> ${totalAmount}
          </p>
        </div>

        <div style={{ background: '#fff3cd', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '0.9rem', color: '#856404' }}>
            ⚠️ Your booking is reserved for 15 minutes. Please complete the payment to confirm.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" onClick={onClose} style={{ flex: 1 }}>
            Cancel
          </button>
          <button className="btn btn-success" onClick={onPayment} style={{ flex: 1 }}>
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
}
