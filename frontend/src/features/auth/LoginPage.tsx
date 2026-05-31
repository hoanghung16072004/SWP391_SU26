import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../services/api/authApi';
import { AuthContext } from '../../services/auth/authContext';
import { PasswordInput } from '../../components/common/PasswordInput';

export default function LoginPage() {
  const navigate = useNavigate();
  const authCtx = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    server?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    let valid = true;

    if (!email.trim()) {
      newErrors.email = 'Vui lòng nhập email.';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email không hợp lệ.';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Vui lòng nhập mật khẩu.';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setErrors({});
    setIsLoading(true);

    try {
      const res = await authApi.login({ email, password });
      const { token, expiresAt, user } = res.data;

      // Persist token so axiosClient interceptor can attach it
      localStorage.setItem('accessToken', token);
      localStorage.setItem('refreshToken', token); // backend single-token; satisfy authProvider check

      // Update auth context
      authCtx?.login(
        {
          id: user.userId,
          email,
          fullName: '',   // not returned by login; can be fetched from profile endpoint later
          role: user.role as any,
        },
        { accessToken: token, refreshToken: token }
      );

      // Redirect by role
      if (user.role?.toLowerCase() === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      if (err.response) {
        const status = err.response.status;
        const data = err.response.data;
        if (status === 401) {
          setErrors({ server: data?.message || 'Email hoặc mật khẩu không chính xác.' });
        } else if (status === 400) {
          setErrors({ server: 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.' });
        } else {
          setErrors({ server: data?.message || 'Đã xảy ra lỗi. Vui lòng thử lại.' });
        }
      } else {
        setErrors({ server: 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra mạng.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">

      {/* Logo */}
      <div className="mb-8 mt-4 sm:mt-10">
        <Link to="/" className="text-2xl font-bold tracking-tight text-black hover:opacity-80 transition-opacity">
          TutorFinder
        </Link>
      </div>

      {/* Form Card */}
      <div className="w-full max-w-[420px] bg-white rounded-[16px] shadow-sm border border-slate-200 p-6 sm:p-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-black mb-2">
            Đăng nhập vào TutorFinder
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Mở khóa lịch học, tìm gia sư và quản lý đặt lịch của bạn.
          </p>
        </div>

        {/* Server Error Banner */}
        {errors.server && (
          <div className="mb-5 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm border border-red-100 flex items-start gap-2">
            <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{errors.server}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5" noValidate>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-email" className="text-sm font-medium text-slate-700">Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              autoComplete="email"
              className={`w-full px-4 py-3 bg-slate-50 border rounded-lg text-sm focus:outline-none focus:ring-1 transition-colors
                ${errors.email
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                  : 'border-slate-300 focus:border-black focus:ring-black'}`}
            />
            {errors.email && <span className="text-sm text-red-500">{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="text-sm font-medium text-slate-700">Mật khẩu</label>
              <Link to="/auth/forgot-password" className="text-sm text-slate-500 hover:text-black transition-colors">
                Quên mật khẩu?
              </Link>
            </div>
            <PasswordInput
              id="login-password"
              label=""
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              error={errors.password}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white py-3.5 rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center h-12 mt-2"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              'Đăng nhập'
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-slate-600">
          Chưa có tài khoản?{' '}
          <Link to="/auth/register" className="font-medium text-black hover:underline focus:outline-none focus:underline">
            Đăng ký ngay
          </Link>
        </div>
      </div>
    </div>
  );
}