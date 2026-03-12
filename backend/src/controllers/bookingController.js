import Booking from '../models/Booking.js';
import { createBooking, cancelBooking } from '../services/bookingService.js';
import { checkIdempotency, storeIdempotency } from '../utils/idempotency.js';

export const bookTickets = async (req, res) => {
  try {
    const { eventId, seats } = req.body;
    const idempotencyKey = req.headers['idempotency-key'];

    if (!idempotencyKey) {
      return res.status(400).json({ message: 'Idempotency key required' });
    }

    const existingResult = checkIdempotency(idempotencyKey);
    if (existingResult) {
      return res.json(existingResult);
    }

    const booking = await createBooking(eventId, req.user._id, seats, idempotencyKey);
    const result = { booking };

    storeIdempotency(idempotencyKey, result);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('event')
      .sort({ createdAt: -1 });

    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('event')
      .populate('user', 'name email');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json({ booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const cancelledBooking = await cancelBooking(req.params.id);
    res.json({ booking: cancelledBooking, message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEventBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ event: req.params.eventId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
