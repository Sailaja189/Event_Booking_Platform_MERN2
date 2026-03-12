import { useParams, useNavigate } from 'react-router-dom';
import { useGetEventByIdQuery } from '../api/apiSlice';
import { useAuth } from '../hooks/useAuth';
import { useBookingStore } from '../store/bookingStore';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data, isLoading } = useGetEventByIdQuery(id);
  const setEventId = useBookingStore(state => state.setEventId);

  if (isLoading) return <div className="loading">Loading event...</div>;

  const event = data?.event;

  const handleBookNow = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setEventId(event._id);
    navigate(`/events/${event._id}/seats`);
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '800px', margin: '2rem auto' }}>
        {event.image && (
          <img src={event.image} alt={event.title} className="event-image" style={{ height: '300px' }} />
        )}
        
        <h1 style={{ color: '#667eea', marginBottom: '1rem' }}>{event.title}</h1>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <span className="badge badge-info">{event.category}</span>
          <span className="badge badge-success">{event.status}</span>
        </div>

        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
          {event.description}
        </p>

        <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Event Details</h3>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            <p><strong>📅 Date:</strong> {new Date(event.date).toLocaleString()}</p>
            <p><strong>📍 Location:</strong> {event.location}</p>
            <p><strong>💰 Price:</strong> ${event.price} per ticket</p>
            <p><strong>🎫 Available Seats:</strong> {event.availableSeats} / {event.totalSeats}</p>
            <p><strong>👤 Organizer:</strong> {event.organizer.name}</p>
          </div>
        </div>

        <button 
          className="btn btn-primary" 
          style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
          onClick={handleBookNow}
          disabled={event.availableSeats === 0}
        >
          {event.availableSeats === 0 ? 'Sold Out' : 'Book Now'}
        </button>
      </div>
    </div>
  );
}
