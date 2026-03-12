import Booking from '../models/Booking.js';
import { cancelBooking } from '../services/bookingService.js';

const BOOKING_TIMEOUT = 15 * 60 * 1000;

export const startBookingWorker = () => {
  setInterval(async () => {
    try {
      const expiredBookings = await Booking.find({
        status: 'pending',
        paymentStatus: 'pending',
        createdAt: { $lt: new Date(Date.now() - BOOKING_TIMEOUT) }
      });

      for (const booking of expiredBookings) {
        await cancelBooking(booking._id);
        console.log(`Auto-cancelled expired booking: ${booking._id}`);
      }
    } catch (error) {
      console.error('Booking worker error:', error);
    }
  }, 60000);
};
