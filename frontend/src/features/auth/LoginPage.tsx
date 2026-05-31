import React from 'react';
import { Link } from 'react-router-dom';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Logo Area */}
      <div className="mb-8 mt-4 sm:mt-10">
        <Link to="/" className="text-2xl font-bold tracking-tight text-black hover:opacity-80 transition-opacity">
          TutorFinder
        </Link>
      </div>

      {/* Elevated Form Card */}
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

        {/* Form Component */}
        <div className="space-y-4">
  <input className="w-full border p-2 rounded" placeholder="Email" />
  <input className="w-full border p-2 rounded" placeholder="Password" type="password" />
  <button className="w-full bg-black text-white p-2 rounded">
    Đăng nhập
  </button>
</div>

        {/* Footer Link */}
        <div className="mt-8 text-center text-sm text-slate-600">
          Chưa có tài khoản? <Link to="/auth/register" className="font-medium text-black hover:underline focus:outline-none focus:underline">Đăng ký ngay</Link>
        </div>
      </div>
    </div>
  );
}