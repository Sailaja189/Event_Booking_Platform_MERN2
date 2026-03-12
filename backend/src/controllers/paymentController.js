import { processPaymentWebhook } from '../services/paymentWebhookService.js';

export const handlePaymentWebhook = async (req, res) => {
  try {
    const webhookData = req.body;
    
    await processPaymentWebhook(webhookData);
    
    res.json({ message: 'Webhook processed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const simulatePayment = async (req, res) => {
  try {
    const { bookingId } = req.body;
    
    const webhookData = {
      bookingId,
      transactionId: `TXN${Date.now()}`,
      status: 'success',
      timestamp: new Date()
    };

    await processPaymentWebhook(webhookData);
    
    res.json({ message: 'Payment simulated successfully', webhookData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
