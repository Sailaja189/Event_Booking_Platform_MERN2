import { useState } from 'react';
import { useGetEventsQuery } from '../api/apiSlice';
import EventCard from '../components/EventCard';

export default function EventList() {
  const [filters, setFilters] = useState({ category: '', search: '' });
  const { data, isLoading } = useGetEventsQuery(filters);

  if (isLoading) return <div className="loading">Loading events...</div>;

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '2rem' }}>Upcoming Events</h1>

      <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search events..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            style={{ flex: 1, minWidth: '200px', padding: '0.75rem', borderRadius: '8px', border: '2px solid #e0e0e0' }}
          />
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            style={{ padding: '0.75rem', borderRadius: '8px', border: '2px solid #e0e0e0' }}
          >
            <option value="">All Categories</option>
            <option value="Music">Music</option>
            <option value="Sports">Sports</option>
            <option value="Technology">Technology</option>
            <option value="Arts">Arts</option>
            <option value="Business">Business</option>
          </select>
        </div>
      </div>

      <div className="grid">
        {data?.events?.map(event => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>

      {data?.events?.length === 0 && (
        <div style={{ textAlign: 'center', color: 'white', fontSize: '1.2rem', marginTop: '3rem' }}>
          No events found
        </div>
      )}
    </div>
  );
}
