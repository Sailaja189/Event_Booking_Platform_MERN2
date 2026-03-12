import Payment from '../models/Payment.js';
import { confirmBooking } from './bookingService.js';

export const processPaymentWebhook = async (webhookData) => {
  const { bookingId, transactionId, status } = webhookData;

  const payment = await Payment.findOne({ booking: bookingId });
  if (!payment) throw new Error('Payment not found');

  payment.transactionId = transactionId;
  payment.webhookData = webhookData;
  payment.status = status === 'success' ? 'completed' : 'failed';
  await payment.save();

  if (status === 'success') {
    await confirmBooking(bookingId);
  }

  return payment;
};
