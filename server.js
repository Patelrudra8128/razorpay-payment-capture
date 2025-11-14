const express = require('express');
const cors = require('cors');
const { capturePayment } = require('./capturePayment');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Razorpay Payment Capture API',
    version: '1.0.0',
    endpoints: {
      'POST /api/capture': 'Capture a payment',
      'GET /health': 'Health check'
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Capture payment endpoint
app.post('/api/capture', async (req, res) => {
  try {
    const { paymentId, amount, currency = 'INR' } = req.body;

    // Validation
    if (!paymentId) {
      return res.status(400).json({
        error: 'paymentId is required',
        message: 'Please provide a paymentId in the request body'
      });
    }

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({
        error: 'amount is required and must be a positive number',
        message: 'Please provide a valid amount (in paise, e.g., 50000 for ₹500)'
      });
    }

    // Capture the payment
    const result = await capturePayment(paymentId, amount, currency);

    res.json({
      success: true,
      message: 'Payment captured successfully',
      data: result
    });

  } catch (error) {
    console.error('Error in capture endpoint:', error);

    if (error.response) {
      // Razorpay API error
      res.status(error.response.status || 500).json({
        success: false,
        error: 'Payment capture failed',
        message: error.response.data?.error?.description || error.message,
        details: error.response.data
      });
    } else {
      // Other errors
      res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: error.message
      });
    }
  }
});

// Start server only when running locally (not on Vercel)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 API endpoint: http://localhost:${PORT}/api/capture`);
  });
}

module.exports = app;

