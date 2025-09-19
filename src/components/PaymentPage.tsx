import React, { useState, useEffect } from "react";
import PaymentForm from "./PaymentForm";
import { retrievePaymentIntent } from "../utils/stripe";
import type { PaymentIntent } from "@stripe/stripe-js/dist/api/payment-intents";
import { useSearchParams } from "react-router-dom";

interface PaymentPageProps {
  amount?: number;
  grade?: string;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ amount, grade }) => {
  const [searchParams] = useSearchParams();
  // Support both Stripe patterns
  const clientSecret = searchParams.get("client_secret") || searchParams.get("payment_intent_client_secret") || "";

  const [loading, setLoading] = useState<boolean>(!!clientSecret);
  const [error, setError] = useState<string>("");
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "succeeded" | "failed">("idle");
  const [paymentIntentInfo, setPaymentIntentInfo] = useState<PaymentIntent | null>(null);

  useEffect(() => {
    if (!clientSecret) {
      setError("Missing payment information in URL.");
      setLoading(false);
      return;
    }
    setLoading(true);
    retrievePaymentIntent(clientSecret)
      .then((result) => {
        console.log("result", result);
        if (result.error) {
          setError("Invalid payment information. Please try again.");
        } else if (result.paymentIntent) {
          setPaymentIntentInfo(result.paymentIntent);
          setPaymentStatus(result.paymentIntent.status === "succeeded" ? "succeeded" : "idle");
        }
      })
      .catch(() => {
        setError("Failed to retrieve payment information.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [clientSecret]);

  const handlePaymentSuccess = () => {
    setPaymentStatus("succeeded");
  };

  const handlePaymentError = (errorMessage: string) => {
    setError(errorMessage);
    setPaymentStatus("failed");
  };

  if (loading) {
    return (
      <div className="w-full">
        <div className="w-full max-w-md mx-auto">
          <div className="card bg-base-100 shadow-md">
            <div className="card-body items-center text-center py-8">
              <span className="loading loading-spinner loading-lg text-primary mb-4"></span>
              <h2 className="card-title text-xl sm:text-2xl mb-2">Setting up your payment...</h2>
              <p className="text-sm sm:text-base text-gray-600">Please wait while we prepare your payment form.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!clientSecret && !loading) {
    return (
      <div className="w-full">
        <div className="w-full max-w-md mx-auto">
          <div className="card bg-base-100 shadow-md">
            <div className="card-body items-center text-center py-8">
              <img src="/vite.svg" alt="Oyo Movers Logo" className="w-16 mb-4 mx-auto" />
              <h2 className="text-2xl font-bold mb-2 text-primary">Welcome to Oyo Movers Payment Portal</h2>
              <p className="text-sm text-gray-700 mb-6">
                To make a payment, please use the payment link provided by Oyo Movers.
                <br />
                If you need assistance, visit our main website.
              </p>
              <a href="https://useroyomovers.eracom.in/" className="btn btn-primary btn-sm mt-2">
                Go to Main Website
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && clientSecret) {
    return (
      <div className="w-full">
        <div className="w-full max-w-md mx-auto">
          <div className="card bg-base-100 shadow-md">
            <div className="card-body items-center text-center py-8">
              <div className="alert alert-error mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span className="text-base">Payment Error</span>
              </div>
              <p className="text-sm text-gray-700">{error}</p>
              <p className="text-xs text-gray-500 mt-4 break-all">
                <strong>Debug:</strong> Parsed clientSecret: <code className="break-words">{clientSecret}</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStatus === "succeeded") {
    return (
      <div className="w-full">
        <div className="w-full max-w-md mx-auto">
          <div className="card bg-base-100 shadow-md items-center">
            <div className="card-body items-center text-center py-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="text-success h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <h2 className="text-success text-2xl mb-2 font-bold">Thank You!</h2>
              <p className="text-base text-gray-900 mb-2">Your payment has been processed successfully.</p>

              <p className="text-sm text-gray-500 mb-4">We appreciate your business.</p>
              {paymentIntentInfo?.amount && (
                <p className="font-semibold text-base">
                  Amount Paid: <span className="text-primary">${(paymentIntentInfo.amount / 100).toFixed(2)}</span>
                </p>
              )}
              {grade && <p className="font-medium text-sm">Grade: {grade}</p>}
              <div className="mt-6">
                <a
                  href={`https://useroyomovers.eracom.in/booking?payment_intent=${paymentIntentInfo?.id}&isCompletePayment=true`}
                  className="btn btn-outline btn-primary btn-sm"
                >
                  Back to Home
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="w-full max-w-2xl mx-auto">
        <PaymentForm
          clientSecret={clientSecret}
          amount={amount || (paymentIntentInfo ? paymentIntentInfo.amount : 0)}
          onSuccess={handlePaymentSuccess}
          onError={handlePaymentError}
        />
      </div>
    </div>
  );
};

export default PaymentPage;
