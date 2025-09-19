import React, { useEffect } from 'react';
import { updatePaymentIntentGrade } from '../utils/stripe';

interface PaymentFailProps {
  paymentIntentId: string;
  grade: string;
}

const PaymentFail: React.FC<PaymentFailProps> = ({ paymentIntentId, grade }) => {
  useEffect(() => {
    if (paymentIntentId && grade) {
      updatePaymentIntentGrade(paymentIntentId, grade);
    }
  }, [paymentIntentId, grade]);

  return (
    <div>
      <h1>Payment Failed</h1>
      <p>There was an issue processing your payment.</p>
    </div>
  );
};

export default PaymentFail;
