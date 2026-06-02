import { Button } from './ui/button';

export interface PaymentReceiptProps {
  clientDetails: {
    fullName: string;
    email: string;
    phone: string;
    birthDate: string;
  };
  serviceDetails: {
    title: string;
    price: string;
  };
  paymentDetails: {
    id: string;
    status: string;
    amount: string;
    currency: string;
    timestamp: string;
  };
}

export default function PaymentReceipt({ 
  clientDetails, 
  serviceDetails, 
  paymentDetails 
}: PaymentReceiptProps) {
  const handleDownload = () => {
    const receiptContent = `
      =================================
           PAYMENT RECEIPT
      =================================
      
      Transaction ID: ${paymentDetails.id}
      Date: ${new Date(paymentDetails.timestamp).toLocaleString()}
      Status: ${paymentDetails.status.toUpperCase()}
      
      --------------------------------
      SERVICE DETAILS
      --------------------------------
      Service: ${serviceDetails.title}
      Amount: ${paymentDetails.amount} ${paymentDetails.currency}
      
      --------------------------------
      CUSTOMER DETAILS
      --------------------------------
      Name: ${clientDetails.fullName}
      Email: ${clientDetails.email}
      Phone: ${clientDetails.phone}
      Date of Birth: ${new Date(clientDetails.birthDate).toLocaleDateString()}
      
      =================================
           Thank you for your payment!
      =================================
    `;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${paymentDetails.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-green-600 dark:text-green-400">Payment Successful!</h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2">Your booking has been confirmed.</p>
      </div>
      
      <div className="space-y-4 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Transaction ID:</span>
          <span className="font-medium">{paymentDetails.id}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Service:</span>
          <span>{serviceDetails.title}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Amount Paid:</span>
          <span className="font-bold">{paymentDetails.amount} {paymentDetails.currency}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Date:</span>
          <span>{new Date(paymentDetails.timestamp).toLocaleString()}</span>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <Button 
          onClick={handleDownload}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          Download Receipt
        </Button>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
          A confirmation has been sent to {clientDetails.email}
        </p>
      </div>
    </div>
  );
}
