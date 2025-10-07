import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { sendOTP } from '../../lib/api/auth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

export const LoginPage = () => {
  const [mobile, setMobile] = useState('');
  const navigate = useNavigate();

const sendOTPMutation = useMutation({
  mutationFn: sendOTP,
  onSuccess: () => {
    // localStorage এ save করো
    localStorage.setItem('otp_mobile', mobile);
    toast.success('OTP sent successfully!');
    navigate('/verify-otp', { state: { mobile } });
  },
  onError: (error: Error) => {
    toast.error(error.message || 'Failed to send OTP');
  },
});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!mobile || mobile.length !== 11) {
      toast.error('Please enter a valid 11-digit mobile number');
      return;
    }

    console.log('Sending data:', { mobile });
    sendOTPMutation.mutate({ mobile });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            LMS Platform
          </h1>
          <p className="text-gray-600">
            Enter your mobile number to login
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Mobile Number"
            type="tel"
            placeholder="01XXXXXXXXX"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            maxLength={11}
            required
          />

          <Button
            type="submit"
            className="w-full"
            isLoading={sendOTPMutation.isPending}
          >
            Send OTP
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Don't have an account? OTP will auto-register you!</p>
        </div>
      </Card>
    </div>
  );
};