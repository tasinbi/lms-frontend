import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { apiClient } from '../../lib/api/client';

export const PaymentFailedPage = () => {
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
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Failed</h1>
          <p className="text-lg text-gray-600">Unable to process your payment</p>
        </div>

        {payment && (
          <>
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="flex items-start gap-4 pb-4 mb-4 border-b border-gray-200">
                <img
                  src={payment.thumbnail || 'https://via.placeholder.com/80'}
                  alt={payment.title}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{payment.title}</h3>
                  <p className="text-xs text-gray-500 font-mono">{payment.transaction_id}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Amount</p>
                  <p className="text-lg font-bold text-gray-900">৳{payment.amount_paid}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-1">Status</p>
                  <span className="inline-flex px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-full">
                    Failed
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Common Issues</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>Insufficient account balance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>Incorrect payment credentials</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>Network connection timeout</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>Bank declined the transaction</span>
                </li>
              </ul>
            </div>
          </>
        )}

        <div className="grid grid-cols-2 gap-3 mb-6">
          <Button
            onClick={() => navigate(`/payment/process/${transactionId}`)}
            className="w-full"
            size="lg"
          >
            Try Again
          </Button>
          
          <Button
            onClick={() => navigate('/courses')}
            variant="outline"
            className="w-full"
          >
            Browse Courses
          </Button>
        </div>

        <div className="text-center pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-2">Need assistance?</p>
          <a 
            href="mailto:support@elearning.com" 
            className="text-primary-600 hover:text-primary-700 font-semibold text-sm"
          >
            Contact Support
          </a>
        </div>
      </Card>
    </div>
  );
};