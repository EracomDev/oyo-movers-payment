import { loadStripe } from '@stripe/stripe-js';
import type { Stripe, StripeElements } from '@stripe/stripe-js';

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_your_publishable_key_here');

export { stripePromise };

// Create a Payment Intent on your backend
export async function createPaymentIntent(amount: number, currency: string = 'usd', grade?: string) {
  try {
    const response = await fetch('/api/stripe/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        amount, 
        currency,
        grade,
        automatic_payment_methods: {
          enabled: true,
        }
      }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create payment intent');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw error;
  }
}

// Confirm payment with client_secret
export async function confirmPayment(
  stripe: Stripe, 
  elements: StripeElements, 
  clientSecret: string
) {
  try {
    const result = await stripe.confirmPayment({
      elements,
      clientSecret,
      confirmParams: {
        return_url: `${window.location.origin}/payment-success`,
      },
    });

    if (result.error) {
      console.error('Payment confirmation error:', result.error);
      return { error: result.error };
    }

    // Payment succeeded, but we're redirecting so this might not be reached
    return { success: true };
  } catch (error) {
    console.error('Error confirming payment:', error);
    return { error };
  }
}

// Retrieve Payment Intent using client_secret
export async function retrievePaymentIntent(clientSecret: string) {
  try {
    const stripe = await stripePromise;
    if (!stripe) throw new Error('Stripe not loaded');

    const { paymentIntent, error } = await stripe.retrievePaymentIntent(clientSecret);
    
    if (error) {
      console.error('Error retrieving payment intent: <><><><><><><><', error);
      return { error };
    }
    if (!paymentIntent) {
      console.error('No payment intent found');
      return { error: new Error('No payment intent found') };
    }
    console.log('Retrieved payment intent:', paymentIntent);
    

    return { paymentIntent };
  } catch (error) {
    console.error('Error retrieving payment intent:', error);
    return { error };
  }
}

export async function updatePaymentIntentGrade(paymentIntentId: string, grade: string) {
  try {
    // Replace with your backend endpoint
    const response = await fetch(`/api/stripe/payment-intent/${paymentIntentId}/update-grade`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grade }),
    });
    if (!response.ok) throw new Error('Failed to update grade');
    return await response.json();
  } catch (error) {
    console.error('Error updating payment intent grade:', error);
  }
}
