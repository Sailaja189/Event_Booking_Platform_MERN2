import { useNavigate } from 'react-router-dom';

export default function EventCard({ event }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/events/${event._id}`)} style={{ cursor: 'pointer' }}>
      {event.image && (
        <img src={event.image} alt={event.title} className="event-image" />
      )}
      <h3 style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>{event.title}</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>
        {event.description.substring(0, 100)}...
      </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <span className="badge badge-info">{event.category}</span>
        <span style={{ fontWeight: 'bold', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '1.2rem' }}>${event.price}</span>
      </div>
      <div style={{ fontSize: '0.9rem', color: '#666' }}>
        <p>📅 {new Date(event.date).toLocaleDateString()}</p>
        <p>📍 {event.location}</p>
        <p>🎫 {event.availableSeats} seats available</p>
      </div>
    </div>
  );
}
