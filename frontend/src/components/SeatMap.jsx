import { useBookingStore } from '../store/bookingStore';

export default function SeatMap({ seats }) {
  const { selectedSeats, toggleSeat } = useBookingStore();

  const getSeatClass = (seat) => {
    if (seat.isBooked) return 'seat booked';
    if (selectedSeats.includes(seat.seatNumber)) return 'seat selected';
    return 'seat available';
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="seat available" style={{ width: '30px', height: '30px' }}></div>
          <span>Available</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="seat selected" style={{ width: '30px', height: '30px' }}></div>
          <span>Selected</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="seat booked" style={{ width: '30px', height: '30px' }}></div>
          <span>Booked</span>
        </div>
      </div>

      <div className="seat-grid">
        {seats.map((seat) => (
          <div
            key={seat.seatNumber}
            className={getSeatClass(seat)}
            onClick={() => !seat.isBooked && toggleSeat(seat.seatNumber)}
          >
            {seat.seatNumber}
          </div>
        ))}
      </div>
    </div>
  );
}
