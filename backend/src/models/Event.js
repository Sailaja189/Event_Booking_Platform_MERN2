import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String },
  totalSeats: { type: Number, required: true, min: 1 },
  availableSeats: { type: Number, required: true },
  price: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed', 'cancelled'], default: 'upcoming' },
  seats: [{
    seatNumber: String,
    isBooked: { type: Boolean, default: false },
    bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }]
}, { timestamps: true });

eventSchema.pre('save', function(next) {
  if (this.isNew && (!this.seats || this.seats.length === 0)) {
    this.seats = Array.from({ length: this.totalSeats }, (_, i) => ({
      seatNumber: `S${i + 1}`,
      isBooked: false
    }));
  }
  next();
});

export default mongoose.model('Event', eventSchema);
