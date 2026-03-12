import express from 'express';
import { handlePaymentWebhook, simulatePayment } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/payment', handlePaymentWebhook);
router.post('/simulate-payment', protect, simulatePayment);

export default router;
