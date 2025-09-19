import React, { useState, useEffect } from "react";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { stripePromise } from "../utils/stripe";

interface PaymentFormProps {
  clientSecret: string;
  amount: number;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const CheckoutForm: React.FC<{
  onSuccess?: () => void;
  onError?: (error: string) => void;
}> = ({ onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    setMessage("");

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment-success`,
      },
    });

    if (error) {
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message || "An unexpected error occurred.");
        onError?.(error.message || "An unexpected error occurred.");
      } else {
        setMessage("An unexpected error occurred.");
        onError?.("An unexpected error occurred.");
      }
    } else {
      onSuccess?.();
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <PaymentElement
        options={{
          layout: "tabs", 
          paymentMethodOrder: ["card", "apple_pay", "google_pay"], 
          // hide email 
        }}
      />
      <div className="mt-6">
        <button
          disabled={isLoading || !stripe || !elements}
          className="btn btn-primary btn-lg w-full h-14 text-lg font-semibold rounded-lg transition-all duration-200 hover:shadow-md"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <span className="loading loading-spinner mr-2"></span>
              Processing...
            </span>
          ) : (
            "Complete Payment"
          )}
        </button>
      </div>
      {message && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-center text-base">
          {message}
        </div>
      )}
    </form>
  );
};

const PaymentForm: React.FC<PaymentFormProps> = ({ clientSecret, amount, onSuccess, onError }) => {
  const [stripeLoaded, setStripeLoaded] = useState(false);

  useEffect(() => {
    stripePromise.then(() => setStripeLoaded(true));
  }, []);

  if (!stripeLoaded) {
    return (
      <div className="flex justify-center items-center min-h-[120px]">
        {" "}
        <span className="loading loading-spinner loading-md text-primary"></span>{" "}
      </div>
    );
  }

  if (!clientSecret) {
    return <div className="alert alert-error">Error: Missing payment information</div>;
  }

  const appearance = {
    theme: "flat" as const,
    variables: {
      colorPrimary: "#4f46e5", // Indigo color to match modern UI
      colorBackground: "#ffffff",
      colorText: "#1f2937", // Darker text for better readability
      colorDanger: "#ef4444", // Red color for errors
      fontFamily: "system-ui, -apple-system, sans-serif",
      spacingUnit: "4px", // Increased spacing
      borderRadius: "8px", // Larger border radius for modern look
      fontSizeBase: "16px", // Larger base font size
      fontWeightNormal: "500", // Slightly bolder text
    },
    rules: {
      ".Input": {
        padding: "12px", // More padding in inputs
        boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
      },
      ".Label": {
        fontWeight: "600", // Bolder labels
        fontSize: "14px",
        marginBottom: "8px",
      },
      ".Tab": {
        padding: "10px 16px",
        borderRadius: "8px",
        border: "1px solid #e5e7eb",
      },
      ".Tab:hover": {
        border: "1px solid #4f46e5",
      },
      ".Tab--selected": {
        borderColor: "#4f46e5",
        boxShadow: "0 1px 3px 0 rgb(79 70 229 / 0.2)",
      },
      ".Error": {
        fontSize: "14px",
        marginTop: "8px",
      },
    },
  };

  const options = {
    clientSecret,
    appearance,
  };

  return (
    <div className="w-full">
      <div className="card w-full max-w-2xl mx-auto bg-base-100 shadow-md rounded-xl overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-r from-indigo-500/8 to-purple-500/8 py-5 px-5 sm:py-6 sm:px-8 border-b border-gray-100">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-800">Complete Your Payment</h2>
            <div className="inline-block bg-white px-4 py-2 rounded-full shadow-sm">
              <p className="text-base sm:text-lg text-gray-700">
                Amount: <span className="font-bold text-indigo-600">${(amount / 100).toFixed(2)}</span>
              </p>
            </div>
          </div>
        </div>
        <div className="card-body p-4 sm:p-8">
          <Elements options={options} stripe={stripePromise}>
            <CheckoutForm onSuccess={onSuccess} onError={onError} />
          </Elements>
          <div className="mt-6 flex items-center justify-center space-x-2 text-sm sm:text-sm text-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <span>Secure payment processed by Stripe</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;
