const axios = require('axios');
require('dotenv').config();

/**
 * Capture a Razorpay payment
 * @param {string} paymentId - The payment ID to capture
 * @param {number} amount - Amount to capture in paise (e.g., 50000 for ₹500)
 * @param {string} currency - Currency code (default: INR)
 * @returns {Promise<Object>} - The API response
 */
async function capturePayment(paymentId, amount, currency = 'INR') {
  const apiUrl = `https://api.razorpay.com/v1/payments/${paymentId}/capture`;
  
  // Get credentials from environment variables or use default
  const keyId = process.env.RAZORPAY_KEY_ID || 'cnpwXtestXRdcZDA22Nf0SSw';
  const keySecret = process.env.RAZORPAY_KEY_SECRET || 'i768Fqf1WN9oxyLX2Unoo93j';
  
  // Create Basic Auth header
  const credentials = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
  
  const config = {
    method: 'POST',
    url: apiUrl,
    headers: {
      'content-type': 'application/json',
      'Authorization': `Basic ${credentials}`
    },
    data: {
      amount: amount,
      currency: currency
    }
  };

  try {
    const response = await axios(config);
    console.log('Payment captured successfully!');
    console.log('Response:', JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error capturing payment:');
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    } else if (error.request) {
      // The request was made but no response was received
      console.error('No response received:', error.request);
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error('Error:', error.message);
    }
    throw error;
  }
}

// Main execution
if (require.main === module) {
  // Get parameters from command line or use defaults from the cURL example
  const paymentId = process.argv[2] || 'pay_RfgNPwd06ZOrfW';
  const amount = parseInt(process.argv[3]) || 50000;
  const currency = process.argv[4] || 'INR';

  console.log(`Capturing payment ${paymentId} for ${amount} ${currency}...\n`);

  capturePayment(paymentId, amount, currency)
    .then(() => {
      console.log('\n✓ Payment capture completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n✗ Payment capture failed');
      process.exit(1);
    });
}

module.exports = { capturePayment };

