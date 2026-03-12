import express from 'express';
import { bookTickets, getMyBookings, getBookingById, cancelBookingById, getEventBookings } from '../controllers/bookingController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, bookTickets);
router.get('/my-bookings', protect, getMyBookings);
router.get('/:id', protect, getBookingById);
router.post('/:id/cancel', protect, cancelBookingById);
router.get('/event/:eventId', protect, restrictTo('organizer'), getEventBookings);

export default router;
