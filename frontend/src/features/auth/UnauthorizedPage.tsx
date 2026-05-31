import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../services/hooks/useAuth';

export default function UnauthorizedPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleBackToLogin = () => {
    logout();
    navigate('/auth/login');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="w-full max-w-[500px] bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl text-center shadow-2xl relative z-10">
        {/* Warning Icon */}
        <div className="w-20 h-20 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        {/* Header */}
        <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">403</h1>
        <h2 className="text-xl font-bold text-slate-200 mb-4">Không có quyền truy cập</h2>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-8">
          Tài khoản của bạn không được cấp quyền truy cập vào bảng quản trị này. Nếu đây là một sai sót, vui lòng liên hệ với Quản trị viên hệ thống của bạn để hỗ trợ.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleBackToLogin}
            className="px-6 py-3 bg-white text-slate-900 rounded-xl font-semibold hover:bg-slate-200 transition-colors shadow-lg"
          >
            Đăng nhập lại
          </button>
          <Link
            to="/"
            className="px-6 py-3 bg-slate-800 text-slate-200 rounded-xl font-semibold hover:bg-slate-700 transition-colors border border-white/15"
          >
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
