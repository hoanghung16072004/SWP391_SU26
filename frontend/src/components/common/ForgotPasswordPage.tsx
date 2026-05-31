import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ForgotPasswordForm } from '../../components/common/ForgotPasswordForm';
import { authApi } from '../../services/api/authApi';

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleForgotPassword = async (email: string) => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await authApi.forgotPassword( email );
      setSuccessMessage('Mã OTP đã được gửi đến email của bạn.');
      
      // Navigate to OTP verification after a short delay to show the success message
      setTimeout(() => {
        navigate('/verify-otp', { state: { email, purpose: 'PasswordReset' } });
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Không thể gửi mã OTP. Vui lòng thử lại sau.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2b2622] p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-[420px] bg-[#383330] border border-[#3f3a36] rounded-[4px] p-6 sm:p-8">
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-medium text-[#f7f5f0] mb-2 tracking-tight">
            Quên mật khẩu
          </h1>
          <p className="text-sm sm:text-base text-[#c9c0ad]">
            Nhập email để nhận mã OTP đặt lại mật khẩu.
          </p>
        </div>

        <ForgotPasswordForm
          onSubmit={handleForgotPassword}
          isLoading={isLoading}
          error={error}
          successMessage={successMessage}
        />

        <div className="mt-6 text-center">
          <Link 
            to="/login" 
            className="text-sm font-medium text-[#c9c0ad] hover:text-[#f7f5f0] transition-colors"
          >
            Quay lại Đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
};