import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetEventByIdQuery, useBookTicketsMutation, useSimulatePaymentMutation } from '../api/apiSlice';
import { useBookingStore } from '../store/bookingStore';
import SeatMap from '../components/SeatMap';
import BookingSummary from '../components/BookingSummary';
import { io } from 'socket.io-client';

export default function SeatSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, refetch } = useGetEventByIdQuery(id);
  const [bookTickets, { isLoading: isBooking }] = useBookTicketsMutation();
  const [simulatePayment] = useSimulatePaymentMutation();
  const { selectedSeats, clearSeats } = useBookingStore();
  const [showSummary, setShowSummary] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  useEffect(() => {
    const socket = io('http://localhost:5002');
    socket.emit('join-event', id);

    socket.on('seat-update', () => {
      refetch();
    });

    return () => socket.disconnect();
  }, [id, refetch]);

  if (isLoading) return <div className="loading">Loading seats...</div>;

  const event = data?.event;

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    try {
      const result = await bookTickets({
        eventId: id,
        seats: selectedSeats
      }).unwrap();

      setBookingId(result.booking._id);
      setShowSummary(true);
    } catch (error) {
      alert(error.data?.message || 'Booking failed');
    }
  };

  const handlePayment = async () => {
    try {
      await simulatePayment(bookingId).unwrap();
      alert('Payment successful! Booking confirmed.');
      clearSeats();
      navigate('/dashboard');
    } catch (error) {
      alert('Payment failed');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '1000px', margin: '2rem auto' }}>
        <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>{event.title}</h2>
        <p style={{ marginBottom: '2rem' }}>Select your seats</p>

        <SeatMap seats={event.seats} />

        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p><strong>Selected Seats:</strong> {selectedSeats.join(', ') || 'None'}</p>
              <p><strong>Total Amount:</strong> ${selectedSeats.length * event.price}</p>
            </div>
            <button 
              className="btn btn-primary" 
              onClick={handleBooking}
              disabled={isBooking || selectedSeats.length === 0}
            >
              {isBooking ? 'Processing...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      </div>

      {showSummary && (
        <BookingSummary
          event={event}
          seats={selectedSeats}
          totalAmount={selectedSeats.length * event.price}
          onPayment={handlePayment}
          onClose={() => setShowSummary(false)}
        />
      )}
    </div>
  );
}
