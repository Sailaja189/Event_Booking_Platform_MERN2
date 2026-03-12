import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGetEventByIdQuery, useUpdateEventMutation } from '../api/apiSlice';
import FileUploader from '../components/FileUploader';
import { validateRequired, validateDate, validateNumber } from '../utils/validators';

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading: loading } = useGetEventByIdQuery(id);
  const [updateEvent, { isLoading }] = useUpdateEventMutation();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    category: 'Music',
    totalSeats: '',
    price: '',
    status: 'upcoming'
  });
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (data?.event) {
      const event = data.event;
      setFormData({
        title: event.title,
        description: event.description,
        date: new Date(event.date).toISOString().slice(0, 16),
        location: event.location,
        category: event.category,
        totalSeats: event.totalSeats,
        price: event.price,
        status: event.status
      });
    }
  }, [data]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validateRequired(formData.title)) newErrors.title = 'Title is required';
    if (!validateRequired(formData.description)) newErrors.description = 'Description is required';
    if (!validateRequired(formData.location)) newErrors.location = 'Location is required';
    if (!validateNumber(formData.price, 0)) newErrors.price = 'Price must be 0 or greater';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => formDataToSend.append(key, formData[key]));
    if (image) formDataToSend.append('image', image);

    try {
      await updateEvent({ id, formData: formDataToSend }).unwrap();
      alert('Event updated successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.data?.message || 'Failed to update event');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '700px', margin: '2rem auto' }}>
        <h2 style={{ color: '#667eea', marginBottom: '2rem' }}>Edit Event</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            {errors.title && <div className="error">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="4"
            />
            {errors.description && <div className="error">{errors.description}</div>}
          </div>

          <div className="form-group">
            <label>Date & Time</label>
            <input
              type="datetime-local"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
            {errors.location && <div className="error">{errors.location}</div>}
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="Music">Music</option>
              <option value="Sports">Sports</option>
              <option value="Technology">Technology</option>
              <option value="Arts">Arts</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="form-group">
            <label>Price per Ticket ($)</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              min="0"
              step="0.01"
            />
            {errors.price && <div className="error">{errors.price}</div>}
          </div>

          <FileUploader onFileSelect={setImage} currentImage={data?.event?.image} />

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              type="button" 
              className="btn btn-secondary" 
              style={{ flex: 1 }}
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={isLoading}>
              {isLoading ? 'Updating...' : 'Update Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
