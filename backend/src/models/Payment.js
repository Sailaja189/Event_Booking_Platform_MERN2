import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
  paymentMethod: { type: String, default: 'webhook' },
  transactionId: { type: String, unique: true, sparse: true },
  webhookData: { type: mongoose.Schema.Types.Mixed }
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);
