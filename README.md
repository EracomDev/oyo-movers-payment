# Stripe Payment Integration with Client Secret Handling

This React application demonstrates how to properly handle Stripe's `client_secret` for secure payment processing.

## Features

- ✅ Complete Stripe Elements integration
- ✅ Client secret handling and validation
- ✅ Payment Intent creation and retrieval
- ✅ URL-based client secret processing (for redirects)
- ✅ TypeScript support with proper types
- ✅ Modern React hooks and components
- ✅ Responsive design with custom styling

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Stripe:**
   - Copy `.env.example` to `.env`
   - Add your Stripe publishable key:
     ```
     VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
     ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

## Understanding Client Secret

The `client_secret` is a unique identifier that Stripe provides when you create a Payment Intent. It's used to:

- Securely identify the payment on the client side
- Confirm payments without exposing sensitive information
- Track payment status and retrieve payment details

### How It Works

1. **Create Payment Intent** (usually on your backend):
   ```javascript
   const paymentIntent = await stripe.paymentIntents.create({
     amount: 2000, // $20.00 in cents
     currency: 'usd',
     metadata: { grade: 'A' }
   });
   // Returns: { client_secret: 'pi_xxx_secret_xxx', ... }
   ```

2. **Use Client Secret** (on frontend):
   ```typescript
   import { PaymentPage } from './components/PaymentPage';
   
   <PaymentPage
     amount={2000}
     grade="A"
     existingClientSecret="pi_xxx_secret_xxx"
   />
   ```

## Components

### PaymentPage
Main component that handles the entire payment flow:
- Creates new Payment Intent or uses existing client_secret
- Manages payment state and error handling
- Displays payment configuration options

### PaymentForm
Stripe Elements integration component:
- Handles payment form rendering
- Processes payment confirmation
- Manages loading states and error messages

### PaymentReturn
Handles payment status after redirects:
- Extracts client_secret from URL parameters
- Retrieves and displays payment status
- Shows payment details and confirmation

## Hooks

### useClientSecretFromUrl
Custom hook for URL-based client_secret handling:
```typescript
const { clientSecret, paymentIntent, loading, error } = useClientSecretFromUrl();
```

## API Integration

The app expects these backend endpoints (implement on your server):

### Create Payment Intent
```
POST /api/stripe/create-payment-intent
Body: { amount: number, currency: string, grade?: string }
Response: { client_secret: string, id: string }
```

### Update Payment Intent
```
POST /api/stripe/payment-intent/{id}/update-grade
Body: { grade: string }
Response: { success: boolean }
```

## Testing

Use Stripe's test card numbers:
- **Success:** `4242 4242 4242 4242`
- **Decline:** `4000 0000 0000 0002`
- **Authentication:** `4000 0025 0000 3155`

## Environment Variables

```bash
# Required
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here

# Optional
VITE_API_URL=http://localhost:3001
```

## Common Use Cases

### 1. New Payment
```typescript
<PaymentPage amount={2000} grade="A" />
```

### 2. Existing Payment Intent
```typescript
<PaymentPage 
  amount={2000} 
  grade="A" 
  existingClientSecret="pi_xxx_secret_xxx" 
/>
```

### 3. URL-based Payment (after redirect)
```typescript
// URL: /payment-return?payment_intent_client_secret=pi_xxx_secret_xxx
<PaymentReturn />
```

### 4. Manual Client Secret Handling
```typescript
import { retrievePaymentIntent, confirmPayment } from './utils/stripe';

// Retrieve payment details
const { paymentIntent, error } = await retrievePaymentIntent(clientSecret);

// Confirm payment
const result = await confirmPayment(stripe, elements, clientSecret);
```

## File Structure

```
src/
├── components/
│   ├── PaymentForm.tsx      # Stripe Elements form
│   ├── PaymentPage.tsx      # Main payment component
│   └── PaymentReturn.tsx    # Post-payment status
├── hooks/
│   └── useClientSecret.ts   # Client secret URL hook
├── utils/
│   └── stripe.ts           # Stripe utility functions
├── styles/
│   └── payment.css         # Payment component styles
└── App.tsx                 # Demo application
```

## Security Notes

- Never expose your Stripe secret key on the frontend
- Always validate payments on your backend
- The client_secret is safe to use on the frontend
- Implement proper error handling for failed payments
- Use HTTPS in production

## Production Checklist

- [ ] Replace test keys with live Stripe keys
- [ ] Implement backend API endpoints
- [ ] Add proper error logging
- [ ] Set up webhook handlers
- [ ] Implement payment confirmation emails
- [ ] Add loading states and user feedback
- [ ] Test with real payment methods

## Learn More

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe React Integration](https://stripe.com/docs/stripe-js/react)
- [Payment Intents API](https://stripe.com/docs/api/payment_intents)
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
