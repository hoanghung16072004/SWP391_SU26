import React from 'react';
import PageHeader from '../../components/layout/PageHeader';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Cấu hình hệ thống"
        description="Quản lý cài đặt chung, cấu hình tích hợp VNPay, hệ thống thông báo và sao lưu dữ liệu."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Navigation settings sidebar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm h-fit">
          <ul className="space-y-2 text-sm font-semibold text-slate-600">
            <li>
              <a href="#general" className="block px-3 py-2 bg-slate-100 text-slate-900 rounded-xl">Cài đặt chung</a>
            </li>
            <li>
              <a href="#payment" className="block px-3 py-2 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-colors">Tích hợp VNPay</a>
            </li>
            <li>
              <a href="#security" className="block px-3 py-2 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-colors">Bảo mật & Phân quyền</a>
            </li>
          </ul>
        </div>

        {/* Content body */}
        <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          
          {/* General settings */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">Thông tin nền tảng</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Tên Nền Tảng</label>
                <input
                  type="text"
                  defaultValue="TutorFinder Viet Nam"
                  className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-slate-900"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Email Hỗ Trợ</label>
                <input
                  type="email"
                  defaultValue="support@tutorfinder.com"
                  className="px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>
          </div>

          {/* System Notifications toggle */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">Thông báo & Email</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-800">Email thông báo đặt lịch mới</p>
                  <p className="text-xs text-slate-500">Tự động gửi email thông báo cho gia sư khi có lịch đặt mới.</p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-slate-900 border-slate-300 rounded focus:ring-slate-900"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-800">Tự động đối soát doanh thu</p>
                  <p className="text-xs text-slate-500">Kích hoạt tác vụ đối soát doanh thu cuối ngày từ VNPay.</p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-slate-900 border-slate-300 rounded focus:ring-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={() => alert('Cài đặt đã được lưu thành công!')}
              className="px-6 py-2.5 bg-slate-950 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors shadow-lg"
            >
              Lưu thay đổi
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
