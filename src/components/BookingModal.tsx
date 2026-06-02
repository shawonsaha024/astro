'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import PayPalButton from './PayPalButton';

interface Service {
  id: string;
  title: string;
  price: string;
  duration?: string;
  icon: string;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
}

interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function BookingModal({ isOpen, onClose, service }: BookingModalProps) {
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  if (!isOpen || !service) return null;

  // Extract numeric price from string (e.g., "₹1,500" -> "1500")
  const numericPrice = service.price.replace(/[₹,]/g, '').trim();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSuccess = async (details: any) => {
    setPaymentDetails(details);
    setStep('success');
    
    // Send email notifications
    try {
      const response = await fetch('/api/send-booking-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerInfo,
          service,
          paymentDetails: details,
        }),
      });

      if (response.ok) {
        console.log('Emails sent successfully');
      } else {
        console.error('Failed to send emails');
      }
    } catch (error) {
      console.error('Error sending emails:', error);
      // Don't block the success flow if email fails
    }
    
    console.log('Payment successful:', details);
    console.log('Customer info:', customerInfo);
  };

  const handlePaymentError = (err: any) => {
    alert('Payment failed. Please try again or contact us via WhatsApp.');
    console.error('Payment error:', err);
  };

  const handlePaymentCancel = (data: any) => {
    console.log('Payment cancelled:', data);
    setStep('form');
  };

  const handleClose = () => {
    setStep('form');
    setCustomerInfo({ name: '', email: '', phone: '', message: '' });
    setPaymentDetails(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div className="p-6">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center mb-2">
                <span className="text-3xl mr-3">{service.icon}</span>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {service.title}
                </h2>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                  {service.price}
                </span>
                {service.duration && (
                  <span className="text-gray-600 dark:text-gray-400">
                    {service.duration}
                  </span>
                )}
              </div>
            </div>

            {/* Step Indicator */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div className={`flex items-center ${step === 'form' ? 'text-indigo-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'form' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    1
                  </div>
                  <span className="ml-2 text-sm font-medium">Your Details</span>
                </div>
                <div className="flex-1 h-1 mx-4 bg-gray-200 dark:bg-gray-700">
                  <div className={`h-full ${step !== 'form' ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`} />
                </div>
                <div className={`flex items-center ${step === 'payment' ? 'text-indigo-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'payment' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    2
                  </div>
                  <span className="ml-2 text-sm font-medium">Payment</span>
                </div>
                <div className="flex-1 h-1 mx-4 bg-gray-200 dark:bg-gray-700">
                  <div className={`h-full ${step === 'success' ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`} />
                </div>
                <div className={`flex items-center ${step === 'success' ? 'text-indigo-600' : 'text-gray-400'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'success' ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    3
                  </div>
                  <span className="ml-2 text-sm font-medium">Confirmation</span>
                </div>
              </div>
            </div>

            {/* Step 1: Customer Information Form */}
            {step === 'form' && (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={customerInfo.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={customerInfo.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={customerInfo.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={customerInfo.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Any specific requirements or questions..."
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Payment */}
            {step === 'payment' && (
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Booking Summary</h3>
                  <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <p><strong>Name:</strong> {customerInfo.name}</p>
                    <p><strong>Email:</strong> {customerInfo.email}</p>
                    <p><strong>Phone:</strong> {customerInfo.phone}</p>
                    <p><strong>Service:</strong> {service.title}</p>
                    <p><strong>Amount:</strong> {service.price}</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mb-4">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      <strong>Note:</strong> PayPal Sandbox (test mode) only supports USD. 
                      Amount will be converted: {service.price} ≈ ${(parseFloat(numericPrice) / 83).toFixed(2)} USD
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
                      In production with live PayPal account, INR payments will work directly.
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Complete your payment securely with PayPal
                  </p>
                  <PayPalButton
                    amount={numericPrice}
                    currency="USD"
                    serviceName={service.title}
                    serviceDescription={`${service.title} - ${service.duration || 'Professional consultation'}`}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                    onCancel={handlePaymentCancel}
                  />
                </div>

                <button
                  onClick={() => setStep('form')}
                  className="w-full px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Back to Details
                </button>
              </div>
            )}

            {/* Step 3: Success */}
            {step === 'success' && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Payment Successful!
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Thank you for your booking. We'll contact you shortly at {customerInfo.email}
                </p>
                
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6 text-left">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Booking Details</h4>
                  <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                    <p><strong>Transaction ID:</strong> {paymentDetails?.id || 'N/A'}</p>
                    <p><strong>Service:</strong> {service.title}</p>
                    <p><strong>Amount Paid:</strong> {service.price}</p>
                    <p><strong>Status:</strong> <span className="text-green-600 dark:text-green-400">Confirmed</span></p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    A confirmation email has been sent to <strong>{customerInfo.email}</strong>
                  </p>
                  <button
                    onClick={handleClose}
                    className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
