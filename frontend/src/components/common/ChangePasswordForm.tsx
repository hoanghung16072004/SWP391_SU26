import React, { useState } from 'react';
import { PasswordInput } from './PasswordInput';

export interface ChangePasswordFormProps {
  onSubmit: (currentPassword: string, newPassword: string) => Promise<void>;
  isLoading: boolean;
  successMessage: string | null;
}

export const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
  onSubmit,
  isLoading,
  successMessage,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [errors, setErrors] = useState<{
    currentPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
  }>({});

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    let isValid = true;

    if (!currentPassword) {
      newErrors.currentPassword = 'Vui lòng nhập mật khẩu hiện tại.';
      isValid = false;
    }

    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!newPassword) {
      newErrors.newPassword = 'Vui lòng nhập mật khẩu mới.';
      isValid = false;
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Mật khẩu phải có ít nhất 8 ký tự.';
      isValid = false;
    } else if (!strongPasswordRegex.test(newPassword)) {
      newErrors.newPassword = 'Mật khẩu phải chứa ít nhất một chữ hoa, chữ thường và số.';
      isValid = false;
    } else if (currentPassword === newPassword) {
      newErrors.newPassword = 'Mật khẩu mới không được trùng với mật khẩu hiện tại.';
      isValid = false;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu mới.';
      isValid = false;
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Mật khẩu và xác nhận mật khẩu không khớp.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;
    setErrors({});

    await onSubmit(currentPassword, newPassword);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full" noValidate>
      <PasswordInput
        id="currentPassword"
        label="Mật khẩu hiện tại"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        placeholder="Nhập mật khẩu hiện tại"
        error={errors.currentPassword}
      />

      <PasswordInput
        id="newPassword"
        label="Mật khẩu mới"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        placeholder="Tạo mật khẩu mới"
        error={errors.newPassword}
      />

      <PasswordInput
        id="confirmPassword"
        label="Xác nhận mật khẩu mới"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        placeholder="Nhập lại mật khẩu mới"
        error={errors.confirmPassword}
      />

      <button
        type="submit"
        disabled={isLoading || !!successMessage}
        className="w-full bg-black text-white py-3.5 rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center h-12 mt-2"
      >
        {isLoading ? (
          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
        ) : (
          'Đổi mật khẩu'
        )}
      </button>
    </form>
  );
};