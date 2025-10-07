import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { apiClient } from '../../lib/api/client';

export const PaymentSuccessPage = () => {
  const { transactionId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ['payment-details', transactionId],
    queryFn: () => apiClient.get(`/payment/details/${transactionId}`),
  });

  const payment = data?.data;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Successful</h1>
          <p className="text-lg text-gray-600">You're now enrolled in the course</p>
        </div>

        {/* Order Details */}
        {payment && (
          <>
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="flex items-start gap-4 pb-6 mb-6 border-b border-gray-200">
                <img
                  src={payment.thumbnail || 'https://via.placeholder.com/120'}
                  alt={payment.title}
                  className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-gray-900 text-lg mb-1">{payment.title}</h2>
                  <p className="text-sm text-gray-600">Lifetime access included</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Transaction ID</p>
                  <p className="font-mono text-sm font-semibold text-gray-900 break-all">
                    {payment.transaction_id}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-1">Amount Paid</p>
                  <p className="text-2xl font-bold text-green-600">৳{payment.amount_paid}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Payment Method</p>
                  <p className="font-semibold text-gray-900 capitalize">
                    {payment.payment_method || 'Card'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-1">Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(payment.enrolled_at).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Next Steps</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Access Your Course</p>
                    <p className="text-xs text-gray-600 mt-0.5">Start learning immediately with all modules unlocked</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Check Your Email</p>
                    <p className="text-xs text-gray-600 mt-0.5">Confirmation and receipt sent to your inbox</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Track Your Progress</p>
                    <p className="text-xs text-gray-600 mt-0.5">Monitor your learning journey in your dashboard</p>
                  </div>
                </li>
              </ul>
            </div>
          </>
        )}

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={() => navigate(`/courses/${payment?.slug || ''}`)}
            className="w-full"
            size="lg"
          >
            Start Learning
          </Button>
          
          <Button
            onClick={() => navigate('/student/dashboard')}
            variant="outline"
            className="w-full"
          >
            My Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
};