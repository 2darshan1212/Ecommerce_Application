import Stripe from 'stripe';
import {} from 'dotenv/config';

let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
}

async function createPaymentIntent(req, res) {
  try {
    const { items, amount, currency = 'inr' } = req.body || {};

    if ((!items || items.length === 0) && (amount === undefined || amount === null)) {
      return res.status(400).json({ error: 'Provide items or amount in request body' });
    }

    const calculateOrderAmount = (itemsArray) =>
      itemsArray.reduce((sum, it) => {
        const price = Number(it.price) || 0;
        const qty = Number(it.quantity) || 1;
        return sum + Math.round(price * qty * 100);
      }, 0);

    const total = items && items.length ? calculateOrderAmount(items) : Math.round(Number(amount) * 100);

    // If Stripe is not configured, return a mock response for testing
    if (!stripe) {
      return res.json({ 
        clientSecret: 'mock_client_secret_' + Date.now(), 
        amount: total,
        message: 'Stripe not configured. This is a mock payment intent for testing.'
      });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency,
      automatic_payment_methods: { enabled: true },
    });

    return res.json({ clientSecret: paymentIntent.client_secret, amount: total });
  } catch (err) {
    console.error('createPaymentIntent error:', err);
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}



async function getPaymentStatus(req, res) {
  try {
    const paymentIntentId =
      req.params?.id || req.params?.orderId || req.query?.paymentIntentId || req.body?.paymentIntentId;

    if (!paymentIntentId) {
      return res.status(400).json({ error: 'Provide paymentIntentId as route param, query or body' });
    }

    // If Stripe is not configured, return a mock response
    if (!stripe) {
      return res.json({
        id: paymentIntentId,
        amount: 0,
        currency: 'inr',
        status: 'succeeded',
        message: 'Stripe not configured. This is a mock payment status.'
      });
    }

    const pi = await stripe.paymentIntents.retrieve(paymentIntentId);

    return res.json({
      id: pi.id,
      amount: pi.amount,
      currency: pi.currency,
      status: pi.status,
      clientSecret: pi.client_secret,
      created: pi.created,
      description: pi.description,
      charges: (pi.charges?.data || []).map(c => ({
        id: c.id,
        amount: c.amount,
        currency: c.currency,
        status: c.status,
        paid: c.paid,
        receipt_url: c.receipt_url,
        payment_method: c.payment_method,
      })),
    });
  } catch (err) {
    console.error('getPaymentStatus error:', err);
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
export default { createPaymentIntent , getPaymentStatus };