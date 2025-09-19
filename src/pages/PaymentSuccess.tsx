import React, { useEffect } from 'react';
import { updatePaymentIntentGrade } from '../utils/stripe';

interface PaymentSuccessProps {
  paymentIntentId: string;
  grade: string;
}

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({ paymentIntentId, grade }) => {
  useEffect(() => {
    if (paymentIntentId && grade) {
      updatePaymentIntentGrade(paymentIntentId, grade);
    }
  }, [paymentIntentId, grade]);

  return (
    <div>
      <h1>Payment Successful!</h1>
      <p>Your payment was processed successfully.</p>
    </div>
  );
};

export default PaymentSuccess;
