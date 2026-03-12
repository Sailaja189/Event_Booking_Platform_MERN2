import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useGetMyEventsQuery, useGetMyBookingsQuery, useDeleteEventMutation, useCancelBookingMutation, useGetEventAnalyticsQuery } from '../api/apiSlice';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedEventId, setSelectedEventId] = useState(null);

  const { data: eventsData, isLoading: eventsLoading } = useGetMyEventsQuery(undefined, {
    skip: user?.role !== 'organizer'
  });

  const { data: bookingsData, isLoading: bookingsLoading } = useGetMyBookingsQuery(undefined, {
    skip: user?.role !== 'attendee'
  });

  const { data: analyticsData } = useGetEventAnalyticsQuery(selectedEventId, {
    skip: !selectedEventId
  });

  const [deleteEvent] = useDeleteEventMutation();
  const [cancelBooking] = useCancelBookingMutation();

  const handleDeleteEvent = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent(id).unwrap();
        alert('Event deleted successfully');
      } catch (error) {
        alert('Failed to delete event');
      }
    }
  };

  const handleCancelBooking = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await cancelBooking(id).unwrap();
        alert('Booking cancelled successfully');
      } catch (error) {
        alert('Failed to cancel booking');
      }
    }
  };

  if (user?.role === 'organizer') {
    if (eventsLoading) return <div className="loading">Loading...</div>;

    return (
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: 'white' }}>My Events</h1>
          <button className="btn btn-primary" onClick={() => navigate('/create-event')}>
            Create New Event
          </button>
        </div>

        <div className="grid">
          {eventsData?.events?.map(event => (
            <div key={event._id} className="card">
              {event.image && <img src={event.image} alt={event.title} className="event-image" />}
              <h3 style={{ color: '#667eea' }}>{event.title}</h3>
              <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
                {event.description.substring(0, 100)}...
              </p>
              <div style={{ marginBottom: '1rem' }}>
                <p>📅 {new Date(event.date).toLocaleDateString()}</p>
                <p>🎫 {event.availableSeats} / {event.totalSeats} available</p>
                <p>💰 ${event.price}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button 
                  className="btn btn-primary" 
                  style={{ flex: 1 }}
                  onClick={() => navigate(`/edit-event/${event._id}`)}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-secondary" 
                  style={{ flex: 1 }}
                  onClick={() => setSelectedEventId(event._id)}
                >
                  Analytics
                </button>
                <button 
                  className="btn btn-danger" 
                  style={{ flex: 1 }}
                  onClick={() => handleDeleteEvent(event._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedEventId && analyticsData && (
          <div className="modal-overlay" onClick={() => setSelectedEventId(null)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2 style={{ color: '#667eea', marginBottom: '1.5rem' }}>Event Analytics</h2>
              <div className="dashboard-stats">
                <div className="stat-card">
                  <h3>{analyticsData.analytics.totalBookings}</h3>
                  <p>Total Bookings</p>
                </div>
                <div className="stat-card">
                  <h3>{analyticsData.analytics.confirmedBookings}</h3>
                  <p>Confirmed</p>
                </div>
                <div className="stat-card">
                  <h3>${analyticsData.analytics.totalRevenue}</h3>
                  <p>Revenue</p>
                </div>
                <div className="stat-card">
                  <h3>{analyticsData.analytics.occupancyRate}%</h3>
                  <p>Occupancy</p>
                </div>
              </div>
              <button className="btn btn-secondary" onClick={() => setSelectedEventId(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (bookingsLoading) return <div className="loading">Loading...</div>;

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '2rem' }}>My Bookings</h1>

      <div className="grid">
        {bookingsData?.bookings?.map(booking => (
          <div key={booking._id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span className={`badge badge-${booking.status === 'confirmed' ? 'success' : booking.status === 'cancelled' ? 'danger' : 'warning'}`}>
                {booking.status}
              </span>
              <span style={{ fontWeight: 'bold' }}>{booking.bookingReference}</span>
            </div>
            <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>{booking.event.title}</h3>
            <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
              <p>📅 {new Date(booking.event.date).toLocaleString()}</p>
              <p>📍 {booking.event.location}</p>
              <p>🎫 Seats: {booking.seats.join(', ')}</p>
              <p style={{ fontWeight: 'bold', color: '#667eea' }}>💰 ${booking.totalAmount}</p>
            </div>
            {booking.status === 'pending' && (
              <button 
                className="btn btn-danger" 
                style={{ width: '100%' }}
                onClick={() => handleCancelBooking(booking._id)}
              >
                Cancel Booking
              </button>
            )}
          </div>
        ))}
      </div>

      {bookingsData?.bookings?.length === 0 && (
        <div style={{ textAlign: 'center', color: 'white', fontSize: '1.2rem', marginTop: '3rem' }}>
          No bookings yet. <a href="/events" style={{ color: '#ffd700' }}>Browse events</a>
        </div>
      )}
    </div>
  );
}
