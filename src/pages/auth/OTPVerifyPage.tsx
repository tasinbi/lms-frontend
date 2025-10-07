import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { verifyOTP } from '../../lib/api/auth';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

export const OTPVerifyPage = () => {
  const [otp, setOTP] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useAuthStore();

  // location.state থেকে বা localStorage থেকে mobile নাও
  const mobile = location.state?.mobile || localStorage.getItem('otp_mobile');

  useEffect(() => {
    if (!mobile) {
      toast.error('Mobile number not found. Please login again.');
      navigate('/login');
    }
  }, [mobile, navigate]);

  const verifyOTPMutation = useMutation({
    mutationFn: verifyOTP,
    onSuccess: (data) => {
      // Success হলে localStorage clear করো
      localStorage.removeItem('otp_mobile');
      toast.success('Login successful!');
      setAuth(data.data.user, data.data.token);
      
      const { role } = data.data.user;
      if (role === 'student') {
        navigate('/dashboard/student');
      } else if (role === 'teacher') {
        navigate('/dashboard/teacher');
      } else if (role === 'admin') {
        navigate('/dashboard/admin');
      } else {
        navigate('/');
      }
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Invalid OTP');
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    if (!mobile) {
      toast.error('Mobile number not found');
      return;
    }

    console.log('Verifying OTP:', { mobile, otp });
    verifyOTPMutation.mutate({ mobile, otp });
  };

  if (!mobile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Verify OTP
          </h1>
          <p className="text-gray-600">
            Enter the OTP sent to <strong>{mobile}</strong>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="OTP Code"
            type="text"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOTP(e.target.value.replace(/\D/g, ''))}
            maxLength={6}
            required
          />

          <Button
            type="submit"
            className="w-full"
            isLoading={verifyOTPMutation.isPending}
          >
            Verify & Login
          </Button>

          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => navigate('/login')}
          >
            Back to Login
          </Button>
        </form>
      </Card>
    </div>
  );
};