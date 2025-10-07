import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { apiClient } from '../../lib/api/client';

const paymentMethods = [
  { 
    id: 'bkash', 
    name: 'bKash', 
    description: 'Mobile Financial Service',
    color: 'bg-pink-500'
  },
  { 
    id: 'nagad', 
    name: 'Nagad', 
    description: 'Digital Payment Platform',
    color: 'bg-orange-500'
  },
  { 
    id: 'rocket', 
    name: 'Rocket', 
    description: 'Mobile Banking Service',
    color: 'bg-purple-500'
  },
  { 
    id: 'card', 
    name: 'Debit/Credit Card', 
    description: 'Visa, Mastercard, Amex',
    color: 'bg-blue-500'
  },
  { 
    id: 'bank', 
    name: 'Bank Transfer', 
    description: 'Direct Bank Transfer',
    color: 'bg-green-500'
  },
];

export const PaymentCheckoutPage = () => {
  const { transactionId } = useParams();
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('');
  const [processingStep, setProcessingStep] = useState(0);

  const { data: paymentData, isLoading } = useQuery({
    queryKey: ['payment-details', transactionId],
    queryFn: () => apiClient.get(`/payment/details/${transactionId}`),
  });

  const completeMutation = useMutation({
    mutationFn: () => apiClient.post('/payment/complete', { transactionId }),
    onSuccess: () => {
      navigate(`/payment/success/${transactionId}`);
    },
    onError: () => {
      navigate(`/payment/failed/${transactionId}`);
    },
  });

  // Auto-complete payment after method selection
  useEffect(() => {
    if (selectedMethod && processingStep === 0) {
      // Start processing animation
      setProcessingStep(1);
      toast.loading('Connecting to payment gateway...', { id: 'payment-toast' });

      const timer1 = setTimeout(() => {
        setProcessingStep(2);
        toast.loading('Verifying payment details...', { id: 'payment-toast' });
      }, 1500);

      const timer2 = setTimeout(() => {
        setProcessingStep(3);
        toast.loading('Processing payment...', { id: 'payment-toast' });
      }, 3000);

      const timer3 = setTimeout(() => {
        toast.dismiss('payment-toast');
        completeMutation.mutate();
      }, 4500);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [selectedMethod]);

  const payment = paymentData?.data;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Secure Checkout</h1>
          <p className="text-gray-600">Complete your payment to access the course</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Payment Methods */}
          <div className="lg:col-span-2">
            <Card>
              <div className="border-b border-gray-200 pb-4 mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Select Payment Method</h2>
                <p className="text-sm text-gray-600 mt-1">Choose your preferred payment option</p>
              </div>
              
              {processingStep === 0 ? (
                <div className="grid grid-cols-1 gap-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`relative p-5 rounded-xl border-2 transition-all text-left ${
                        selectedMethod === method.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${method.color} rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
                          {method.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">{method.name}</div>
                          <div className="text-sm text-gray-600">{method.description}</div>
                        </div>
                        {selectedMethod === method.id && (
                          <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-12">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-6">
                      <Spinner size="lg" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {processingStep === 1 && 'Connecting to payment gateway...'}
                      {processingStep === 2 && 'Verifying payment details...'}
                      {processingStep === 3 && 'Processing payment...'}
                    </h3>
                    <p className="text-gray-600">Please wait, do not close this page</p>
                    
                    {/* Progress Bar */}
                    <div className="max-w-md mx-auto mt-6">
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary-500 transition-all duration-1000"
                          style={{ width: `${processingStep * 33.33}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedMethod && processingStep === 0 && (
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    <strong>Demo Mode:</strong> This is a demonstration environment. 
                    Payment will be automatically processed in a few seconds.
                  </p>
                </div>
              )}
            </Card>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
                <div className="w-10 h-10 bg-green-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-xs font-medium text-gray-700">256-bit SSL</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
                <div className="w-10 h-10 bg-blue-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-xs font-medium text-gray-700">PCI Compliant</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
                <div className="w-10 h-10 bg-purple-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                </div>
                <p className="text-xs font-medium text-gray-700">Trusted</p>
              </div>
            </div>
          </div>

          {/* Right - Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <Card>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-4 border-b border-gray-200">
                  Order Summary
                </h2>
                
                {/* Course Image */}
                <div className="mb-6">
                  <img
                    src={payment?.thumbnail || 'https://via.placeholder.com/400x200'}
                    alt={payment?.title}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                  />
                  <h3 className="font-semibold text-gray-900 leading-tight">{payment?.title}</h3>
                </div>

                {/* Price Details */}
                <div className="space-y-3 pb-4 mb-4 border-b border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Course Price</span>
                    <span className="font-medium text-gray-900">৳{payment?.price}</span>
                  </div>
                  
                  {payment?.discount_price > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600">Discount</span>
                      <span className="font-medium text-green-600">-৳{payment?.price - payment?.discount_price}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Processing Fee</span>
                    <span className="font-medium text-gray-900">৳0</span>
                  </div>
                </div>

                {/* Total */}
                <div className="mb-6">
                  <div className="flex justify-between items-baseline">
                    <span className="text-base font-semibold text-gray-900">Total Amount</span>
                    <span className="text-3xl font-bold text-gray-900">৳{payment?.amount_paid}</span>
                  </div>
                </div>

                {/* Security Note */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Your payment is secure and encrypted. We never store your card details.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};