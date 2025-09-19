import { useEffect, useState } from 'react';
import type { PaymentIntent } from '@stripe/stripe-js';
import { retrievePaymentIntent } from '../utils/stripe';

// Hook to extract and handle client_secret from URL parameters
export const useClientSecretFromUrl = () => {
  const [clientSecret, setClientSecret] = useState<string>('');
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const secretFromUrl = urlParams.get('payment_intent_client_secret');
    
    if (secretFromUrl) {
      handleClientSecret(secretFromUrl);
    }
  }, []);

  const handleClientSecret = async (secret: string) => {
    setLoading(true);
    setError('');
    
    try {
      const result = await retrievePaymentIntent(secret);
      
      if (result.error) {
        setError('Invalid payment information');
      } else if (result.paymentIntent) {
        setClientSecret(secret);
        setPaymentIntent(result.paymentIntent);
      }
    } catch (error) {
      console.error('Failed to retrieve payment intent:', error);
      setError('Failed to retrieve payment information');
    } finally {
      setLoading(false);
    }
  };

  return {
    clientSecret,
    paymentIntent,
    loading,
    error,
    setClientSecret: handleClientSecret
  };
};
