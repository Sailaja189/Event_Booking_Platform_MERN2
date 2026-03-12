import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateEventMutation } from '../api/apiSlice';
import FileUploader from '../components/FileUploader';
import { validateRequired, validateDate, validateNumber } from '../utils/validators';

export default function CreateEvent() {
  const navigate = useNavigate();
  const [createEvent, { isLoading }] = useCreateEventMutation();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    category: 'Music',
    totalSeats: '',
    price: ''
  });
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validateRequired(formData.title)) newErrors.title = 'Title is required';
    if (!validateRequired(formData.description)) newErrors.description = 'Description is required';
    if (!validateDate(formData.date)) newErrors.date = 'Date must be in the future';
    if (!validateRequired(formData.location)) newErrors.location = 'Location is required';
    if (!validateNumber(formData.totalSeats, 1)) newErrors.totalSeats = 'Total seats must be at least 1';
    if (!validateNumber(formData.price, 0)) newErrors.price = 'Price must be 0 or greater';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (image) data.append('image', image);

    try {
      await createEvent(data).unwrap();
      alert('Event created successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.data?.message || 'Failed to create event');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '700px', margin: '2rem auto' }}>
        <h2 style={{ color: '#667eea', marginBottom: '2rem' }}>Create New Event</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Event title"
            />
            {errors.title && <div className="error">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Event description"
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
            {errors.date && <div className="error">{errors.date}</div>}
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Event location"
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
            <label>Total Seats</label>
            <input
              type="number"
              value={formData.totalSeats}
              onChange={(e) => setFormData({ ...formData, totalSeats: e.target.value })}
              placeholder="Number of seats"
              min="1"
            />
            {errors.totalSeats && <div className="error">{errors.totalSeats}</div>}
          </div>

          <div className="form-group">
            <label>Price per Ticket ($)</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="Ticket price"
              min="0"
              step="0.01"
            />
            {errors.price && <div className="error">{errors.price}</div>}
          </div>

          <FileUploader onFileSelect={setImage} />

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isLoading}>
            {isLoading ? 'Creating...' : 'Create Event'}
          </button>
        </form>
      </div>
    </div>
  );
}
