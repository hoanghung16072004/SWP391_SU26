import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { authApi } from '../../services/api/authApi';

export default function OtpVerificationPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await authApi.verifyOtp(email, otp, 'Registration');
      setMessage('OTP verified successfully. You may now login.');
      setError('');
      navigate('/auth/login');
    } catch (err: any) {
      setError(err.message || 'OTP verification failed.');
      setMessage('');
    }
  };

  return (
    <div className="max-w-md">
      <h1 className="mb-4 text-3xl font-bold">Verify OTP</h1>
      {message && <div className="mb-4 rounded-2xl bg-emerald-100 p-4 text-sm text-emerald-900">{message}</div>}
      {error && <div className="mb-4 rounded-2xl bg-rose-100 p-4 text-sm text-rose-800">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <Input label="OTP Code" type="text" value={otp} onChange={(event) => setOtp(event.target.value)} />
        <Button type="submit">Verify OTP</Button>
      </form>
    </div>
  );
}
