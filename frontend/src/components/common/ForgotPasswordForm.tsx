import React, { useState } from 'react';

interface ForgotPasswordFormProps {
  onSubmit: (email: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onSubmit,
  isLoading,
  error,
  successMessage,
}) => {
  const [email, setEmail] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!email) {
      setValidationError('Vui lòng nhập email.');
      return;
    }

    if (!validateEmail(email)) {
      setValidationError('Email không hợp lệ.');
      return;
    }

    await onSubmit(email);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="p-3 text-sm text-[#f7f5f0] bg-red-900/50 border border-red-500 rounded-[3px]">
          {error}
        </div>
      )}
      {successMessage && (
        <div className="p-3 text-sm text-[#2b2622] bg-[#f7f5f0] border border-[#f7f5f0] rounded-[3px]">
          {successMessage}
        </div>
      )}

      <div className="flex flex-col gap-1">
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
          disabled={isLoading || !!successMessage}
          className="px-2.5 py-2 text-sm bg-[#383330] text-[#f7f5f0] border border-[#3f3a36] rounded-[3px] focus:outline-none focus:border-[#f7f5f0] transition-colors disabled:opacity-50 placeholder-[#aea69c]"
        />
        {validationError && (
          <span className="text-xs text-red-400 mt-1">{validationError}</span>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading || !!successMessage}
        className="mt-2 w-full py-2 px-4 text-sm font-medium bg-[#f7f5f0] text-[#2b2622] rounded-[3px] hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#f7f5f0] focus:ring-offset-2 focus:ring-offset-[#2b2622] transition-colors disabled:opacity-50 flex justify-center items-center"
      >
        {isLoading ? (
          <svg className="animate-spin h-5 w-5 text-[#2b2622]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : (
          'Gửi mã OTP'
        )}
      </button>
    </form>
  );
};