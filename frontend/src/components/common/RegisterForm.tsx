import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PasswordInput } from './PasswordInput';
import { authApi } from '../../services/api/authApi';

export function RegisterForm() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'Student' | 'Tutor' | ''>('');

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    role?: string;
    server?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    let isValid = true;

    if (!fullName.trim()) {
      newErrors.fullName = 'Vui lòng nhập họ và tên.';
      isValid = false;
    }

    if (!email.trim()) {
      newErrors.email = 'Vui lòng nhập email.';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email không hợp lệ.';
      isValid = false;
    }

    // Password policy must match backend @Pattern: min 8 chars, uppercase, lowercase, digit, special char (@$!%*?&)
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!password) {
      newErrors.password = 'Vui lòng nhập mật khẩu.';
      isValid = false;
    } else if (password.length < 8) {
      newErrors.password = 'Mật khẩu phải có ít nhất 8 ký tự.';
      isValid = false;
    } else if (!strongPasswordRegex.test(password)) {
      newErrors.password = 'Mật khẩu phải chứa ít nhất một chữ hoa, chữ thường, số và ký tự đặc biệt (@$!%*?&).';
      isValid = false;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu.';
      isValid = false;
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Mật khẩu và xác nhận mật khẩu không khớp.';
      isValid = false;
    }

    if (!role) {
      newErrors.role = 'Vui lòng chọn vai trò.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setErrors({});
    setIsLoading(true);

    try {
      await authApi.register({ fullName, email, password, role } as any);

      // Registration successful → redirect to login with success message
      navigate('/auth/login', {
        state: { message: 'Đăng ký thành công! Vui lòng đăng nhập.' }
      });
    } catch (err: any) {
      if (err.response) {
        if (err.response.status === 409) {
          setErrors({ email: 'Email này đã được đăng ký. Vui lòng dùng email khác hoặc đăng nhập.' });
        } else if (err.response.status === 400) {
          const data = err.response.data;
          // API spec §15: { code, message, details: [{ field, error }] }
          if (data?.details?.length) {
            const fieldErrors: typeof errors = {};
            data.details.forEach((d: { field: string; error: string }) => {
              const key = d.field as keyof typeof fieldErrors;
              fieldErrors[key] = d.error;
            });
            setErrors(fieldErrors);
          } else {
            setErrors({ server: data?.message || 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.' });
          }
        } else {
          setErrors({ server: err.response.data?.message || 'Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.' });
        }
      } else {
        setErrors({ server: 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra mạng.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister} className="flex flex-col gap-5 w-full" noValidate>
      {errors.server && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm border border-red-100 flex items-start gap-2">
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{errors.server}</span>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-700">Vai trò</label>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setRole('Student')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all ${role === 'Student' ? 'bg-white text-black shadow-sm' : 'text-slate-500 hover:text-black'}`}
          >
            Học sinh / Phụ huynh
          </button>
          <button
            type="button"
            onClick={() => setRole('Tutor')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all ${role === 'Tutor' ? 'bg-white text-black shadow-sm' : 'text-slate-500 hover:text-black'}`}
          >
            Gia sư
          </button>
        </div>
        {errors.role && <span className="text-sm text-red-500 mt-1">{errors.role}</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="fullName" className="text-sm font-medium text-slate-700">Họ và tên</label>
        <input
          id="fullName"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Nguyễn Văn A"
          className={`w-full px-4 py-3 bg-slate-50 border rounded-lg text-sm focus:outline-none focus:ring-1 transition-colors ${errors.fullName ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 focus:border-black focus:ring-black'}`}
        />
        {errors.fullName && <span className="text-sm text-red-500">{errors.fullName}</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
          className={`w-full px-4 py-3 bg-slate-50 border rounded-lg text-sm focus:outline-none focus:ring-1 transition-colors ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 focus:border-black focus:ring-black'}`}
        />
        {errors.email && <span className="text-sm text-red-500">{errors.email}</span>}
      </div>

      <PasswordInput id="password" label="Mật khẩu" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Tạo mật khẩu" error={errors.password} />
      <PasswordInput id="confirmPassword" label="Xác nhận mật khẩu" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Nhập lại mật khẩu" error={errors.confirmPassword} />

      <p className="text-xs text-slate-500 leading-relaxed">
        Bằng việc đăng ký, bạn đồng ý với <a href="/terms" className="text-black hover:underline font-medium">Điều khoản dịch vụ</a> và <a href="/privacy" className="text-black hover:underline font-medium">Chính sách bảo mật</a> của chúng tôi.
      </p>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-black text-white py-3.5 rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center h-12 mt-2"
      >
        {isLoading ? (
          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
        ) : (
          'Đăng ký'
        )}
      </button>
    </form>
  );
}