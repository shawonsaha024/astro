'use client';

import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || 'test';

interface PayPalButtonProps {
  amount: string;
  currency?: 'INR' | 'USD';
  serviceName: string;
  serviceDescription?: string;
  onSuccess: (details: any) => void;
  onError: (err: any) => void;
  onCancel: (data: any) => void;
}

export default function PayPalButton({ 
  amount, 
  currency = 'USD',  // Using USD for sandbox - change to INR in production with live account
  serviceName,
  serviceDescription = 'Professional consultation service',
  onSuccess, 
  onError, 
  onCancel 
}: PayPalButtonProps) {
  // Convert INR to USD for sandbox testing (approximate conversion)
  // In production with live PayPal account, INR will work directly
  const convertToUSD = (inrAmount: string) => {
    const inr = parseFloat(inrAmount);
    // Approximate conversion: 1 USD = 83 INR
    const usd = inr / 83;
    return usd.toFixed(2);
  };
  
  // Convert amount to a valid number string for PayPal
  const amountValue = currency === 'USD' ? convertToUSD(amount) : parseFloat(amount).toFixed(2);
  
  return (
    <PayPalScriptProvider 
      options={{
        'client-id': CLIENT_ID,
        'components': 'buttons',
        'currency': currency,
        'intent': 'capture',
        'data-sdk-integration-source': 'integrationbuilder_sc'
      } as any} // Using 'as any' to bypass type checking for PayPal's custom options
    >
      <div className="mt-4">
        <PayPalButtons
          style={{ 
            layout: 'vertical',
            color: 'blue',
            shape: 'rect',
            label: 'pay',
            height: 40
          }}
          createOrder={(data, actions) => {
            return actions.order.create({
              intent: 'CAPTURE',
              purchase_units: [
                {
                  amount: {
                    value: amountValue,
                    currency_code: currency,
                    breakdown: {
                      item_total: {
                        currency_code: currency,
                        value: amountValue
                      }
                    }
                  },
                  items: [
                    {
                      name: serviceName,
                      description: serviceDescription,
                      quantity: '1',
                      unit_amount: {
                        currency_code: currency,
                        value: amountValue
                      }
                    }
                  ]
                }
              ]
            });
          }}
          onApprove={async (data, actions) => {
            try {
              if (actions.order) {
                const details = await actions.order.capture();
                onSuccess(details);
              }
            } catch (err) {
              console.error('Error capturing order:', err);
              onError(err);
            }
          }}
          onError={(err) => {
            console.error('PayPal Error:', err);
            onError(err);
          }}
          onCancel={(data) => {
            console.log('Payment cancelled', data);
            onCancel(data);
          }}
        />
      </div>
    </PayPalScriptProvider>
  );
}
