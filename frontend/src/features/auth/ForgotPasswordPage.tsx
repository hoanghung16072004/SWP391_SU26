import { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { authApi } from '../../services/api/authApi';
import { isEmail } from '../../services/utils/validators';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isEmail(email)) {
      setError('Please enter a valid email.');
      return;
    }

    try {
      await authApi.forgotPassword(email);
      setMessage('If that email exists, an OTP has been sent.');
      setError('');
    } catch (err: any) {
      setError(err.message || 'Unable to send OTP.');
      setMessage('');
    }
  };

  return (
    <div className="max-w-md">
      <h1 className="mb-4 text-3xl font-bold">Forgot Password</h1>
      {message && <div className="mb-4 rounded-2xl bg-emerald-100 p-4 text-sm text-emerald-900">{message}</div>}
      {error && <div className="mb-4 rounded-2xl bg-rose-100 p-4 text-sm text-rose-800">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <Button type="submit">Send OTP</Button>
      </form>
    </div>
  );
}
