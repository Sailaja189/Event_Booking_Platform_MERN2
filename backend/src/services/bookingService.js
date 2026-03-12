import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import Payment from '../models/Payment.js';
import { sendBookingConfirmation } from './emailService.js';

export const createBooking = async (eventId, userId, seats, idempotencyKey) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const event = await Event.findById(eventId).session(session);
    if (!event) throw new Error('Event not found');

    const requestedSeats = event.seats.filter(s => seats.includes(s.seatNumber));
    if (requestedSeats.some(s => s.isBooked)) {
      throw new Error('Some seats are already booked');
    }

    requestedSeats.forEach(seat => {
      seat.isBooked = true;
      seat.bookedBy = userId;
    });
    event.availableSeats -= seats.length;
    await event.save({ session });

    const totalAmount = event.price * seats.length;
    const booking = await Booking.create([{
      event: eventId,
      user: userId,
      seats,
      totalAmount,
      idempotencyKey,
      status: 'pending'
    }], { session });

    await Payment.create([{
      booking: booking[0]._id,
      amount: totalAmount,
      status: 'pending'
    }], { session });

    await session.commitTransaction();
    return booking[0];
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

export const confirmBooking = async (bookingId) => {
  const booking = await Booking.findByIdAndUpdate(
    bookingId,
    { status: 'confirmed', paymentStatus: 'completed' },
    { new: true }
  ).populate('event user');

  await Payment.findOneAndUpdate(
    { booking: bookingId },
    { status: 'completed' }
  );

  await sendBookingConfirmation(booking.user.email, {
    bookingReference: booking.bookingReference,
    eventTitle: booking.event.title,
    seats: booking.seats,
    totalAmount: booking.totalAmount
  });

  return booking;
};

export const cancelBooking = async (bookingId) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const booking = await Booking.findById(bookingId).session(session);
    if (!booking) throw new Error('Booking not found');
    if (booking.status === 'cancelled') throw new Error('Already cancelled');

    const event = await Event.findById(booking.event).session(session);
    booking.seats.forEach(seatNumber => {
      const seat = event.seats.find(s => s.seatNumber === seatNumber);
      if (seat) {
        seat.isBooked = false;
        seat.bookedBy = null;
      }
    });
    event.availableSeats += booking.seats.length;
    await event.save({ session });

    booking.status = 'cancelled';
    await booking.save({ session });

    await Payment.findOneAndUpdate(
      { booking: bookingId },
      { status: 'refunded' },
      { session }
    );

    await session.commitTransaction();
    return booking;
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};
