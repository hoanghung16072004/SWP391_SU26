import React from 'react';
import { Link } from 'react-router-dom';
import { RegisterForm } from '../../components/common/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Logo Area */}
      <div className="mb-6 mt-2 sm:mt-6">
        <Link to="/" className="text-2xl font-bold tracking-tight text-black hover:opacity-80 transition-opacity">
          TutorFinder
        </Link>
      </div>

      {/* Elevated Form Card */}
      <div className="w-full max-w-[480px] bg-white rounded-[16px] shadow-sm border border-slate-200 p-6 sm:p-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-black mb-2">
            Tạo tài khoản TutorFinder
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Bắt đầu tìm gia sư, đặt lịch và quản lý học tập của bạn.
          </p>
        </div>

        {/* Form Component */}
        <RegisterForm />

        {/* Footer Link */}
        <div className="mt-8 text-center text-sm text-slate-600">
          Đã có tài khoản? <Link to="/auth/login" className="font-medium text-black hover:underline focus:outline-none focus:underline">Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}