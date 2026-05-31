import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChangePasswordForm } from '../../components/common/ChangePasswordForm';
import { authApi } from '../../services/api/authApi';

export const ChangePasswordPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChangePassword = async (currentPassword: string, newPassword: string) => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Bạn chưa đăng nhập. Vui lòng đăng nhập lại.');
      }
      
await authApi.changePassword({
  currentPassword,
  newPassword,
});
      setSuccessMessage('Đổi mật khẩu thành công. Bạn có thể sử dụng mật khẩu mới cho lần đăng nhập sau.');
    } catch (err: any) {
      setError(err.message || 'Không thể đổi mật khẩu. Vui lòng thử lại sau.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-[420px] bg-white shadow-lg shadow-slate-200/50 border border-slate-100 rounded-3xl p-6 sm:p-8">
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-black mb-2 tracking-tight">
            Đổi mật khẩu
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Vui lòng nhập mật khẩu hiện tại và mật khẩu mới để bảo mật tài khoản.
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm border border-red-100 flex items-start gap-2">
            <span>{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm border border-green-100 flex items-start gap-2">
            <span>{successMessage}</span>
          </div>
        )}

        <ChangePasswordForm
          onSubmit={handleChangePassword}
          isLoading={isLoading}
          successMessage={successMessage}
        />
      </div>
    </div>
  );
};