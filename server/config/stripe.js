// server/config/stripe.js

import Stripe from 'stripe';

// OPTION 1: If you want to use Stripe, add STRIPE_SECRET_KEY to .env
// OPTION 2: If you want to use Razorpay only, delete this file and use razorpay.js instead

// Check if Stripe key exists in environment variables
if (!process.env.STRIPE_SECRET_KEY) {
    console.warn('WARNING: STRIPE_SECRET_KEY is not set in environment variables');
    console.warn('If you are using Razorpay, please update your code to use razorpay.js instead');
}

// Initialize Stripe with the secret key from environment variables
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'dummy_key_to_prevent_crash', {
    apiVersion: '2023-10-16', // Use latest stable API version
});

export default stripe;