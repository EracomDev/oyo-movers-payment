import React from "react";
import type { PaymentIntent } from "@stripe/stripe-js";
import { useClientSecretFromUrl } from "../hooks/useClientSecret";
// import { useSearchParams } from "react-router-dom";

const PaymentReturn: React.FC = () => {
  const { paymentIntent, loading, error } = useClientSecretFromUrl();
  // const [searchParams] = useSearchParams();
  console.log("11111111111111111111111", paymentIntent);

  if (loading) {
    return (
      <div className="w-full px-4 sm:px-6">
        <div className="w-full max-w-md mx-auto">
          <div className="card bg-base-100 shadow-md">
            <div className="card-body items-center text-center py-8">
              <span className="loading loading-spinner loading-lg text-primary mb-4"></span>
              <h2 className="card-title text-xl mb-2">Processing Payment</h2>
              <p className="text-sm text-gray-600">Please wait while we confirm your payment status.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full px-4 sm:px-6">
        <div className="w-full max-w-md mx-auto">
          <div className="card bg-base-100 shadow-md">
            <div className="card-body items-center text-center py-8">
              <div className="alert alert-error mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>Payment Error</span>
              </div>
              <p className="text-sm text-gray-700">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!paymentIntent) {
    return (
      <div className="w-full px-4 sm:px-6">
        <div className="w-full max-w-md mx-auto">
          <div className="card bg-base-100 shadow-md">
            <div className="card-body items-center text-center py-8">
              <div className="alert alert-warning mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                <span>No Payment Information</span>
              </div>
              <p className="text-sm text-gray-700">No payment information found in the URL.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const status = paymentIntent.status as PaymentIntent["status"];

  const renderStatus = () => {
    switch (status) {
      case 'succeeded':
        return (
          <div role="alert" className="alert alert-success text-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-8 w-8" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>Your payment has succeeded.</span>
          </div>
        );
      case 'processing':
        return (
          <div role="alert" className="alert alert-info text-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>Your payment is processing.</span>
          </div>
        );
      case 'requires_payment_method':
        return (
          <div role="alert" className="alert alert-warning text-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-8 w-8" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            <span>Your payment was not successful, please try again.</span>
          </div>
        );
      default:
        return (
          <div role="alert" className="alert alert-error text-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-8 w-8" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>Something went wrong.</span>
          </div>
        );
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 mt-6">
      <div className="w-full max-w-md mx-auto">
        <div className="card bg-base-100 shadow-md">
          <div className="card-body p-6">
            <div className="mb-4">
              {renderStatus()}
            </div>

            {paymentIntent && (
              <div className="text-sm text-gray-700 space-y-3">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 border-b pb-2 mb-3">Payment Details</h3>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <strong className="text-sm">Payment Intent ID:</strong>
                  <code className="bg-gray-100 px-3 py-1 rounded-md text-xs break-words">{paymentIntent.id}</code>
                </div>
                <div className="flex justify-between items-center">
                  <strong className="text-sm">Status:</strong>
                  <span className="font-medium capitalize text-sm">{paymentIntent.status.replace(/_/g, ' ')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <strong className="text-sm">Amount:</strong>
                  <span className="text-sm">${(paymentIntent.amount / 100).toFixed(2)} {paymentIntent.currency.toUpperCase()}</span>
                </div>
              </div>
            )}

            <div className="card-actions justify-end mt-6">
              <a
                href={`https://useroyomovers.eracom.in/booking?payment_intent=${paymentIntent?.id}&isCompletePayment=true`}
                className="btn btn-primary btn-sm"
              >
                Go to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentReturn;
