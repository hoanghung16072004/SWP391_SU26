import React, { useEffect, useState } from 'react';
import { adminApi, AdminStats } from '../../services/api/adminApi';
import PageHeader from '../../components/layout/PageHeader';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const res = await adminApi.getStats();
        setStats(res.data);
        setError(null);
      } catch (err: any) {
        console.error('Failed to fetch admin stats', err);
        setError('Không thể tải dữ liệu thống kê hệ thống.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <span className="w-8 h-8 border-4 border-slate-900 border-t-transparent rounded-full animate-spin"></span>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl flex items-center gap-3">
        <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>{error || 'Lỗi không xác định.'}</span>
      </div>
    );
  }

  // Formatting revenue
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  // SVG Chart rendering calculation
  const chartWidth = 500;
  const chartHeight = 150;
  const padding = 20;

  const dataPoints = stats.monthlyStats || [];
  const maxVal = Math.max(...dataPoints.map((d) => d.total), 100000);

  // Generate SVG coordinates
  const coordinates = dataPoints.map((point, index) => {
    const x = padding + (index * (chartWidth - padding * 2)) / Math.max(dataPoints.length - 1, 1);
    const y = chartHeight - padding - (point.total * (chartHeight - padding * 2)) / maxVal;
    return { x, y, label: point.month, val: point.total };
  });

  // SVG Path Strings
  const pathD = coordinates.length > 0 
    ? `M ${coordinates[0].x} ${coordinates[0].y} ` + coordinates.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
    : '';

  const areaD = coordinates.length > 0
    ? `${pathD} L ${coordinates[coordinates.length - 1].x} ${chartHeight - padding} L ${coordinates[0].x} ${chartHeight - padding} Z`
    : '';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <PageHeader
          title="Admin Dashboard"
          description="Giám sát hoạt động của nền tảng TutorFinder, theo dõi doanh thu và đặt lịch."
        />
        <div className="text-xs font-semibold px-3 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-full animate-pulse">
          ● Hệ thống trực tuyến
        </div>
      </div>

      {/* Cards Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Users */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500">Tổng Người Dùng</p>
            <h3 className="text-3xl font-extrabold tracking-tight text-slate-900">{stats.totalUsers}</h3>
          </div>
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17 20H22V18C22 15.7909 20.2091 14 18 14C17.2952 14 16.6385 14.183 16.0694 14.5036M17 20H7M17 20V18C17 16.764 16.44 15.6591 15.5564 14.916M7 20H2V18C2 15.7909 3.79086 14 6 14C6.70477 14 7.3615 14.183 7.93064 14.5036M7 20V18C7 16.764 7.56 15.6591 8.44356 14.916M12 10C14.2091 10 16 8.20914 16 6C16 3.79086 14.2091 2 12 2C9.79086 2 8 3.79086 8 6C8 8.20914 9.79086 10 12 10ZM21 8C21 9.65685 19.6569 11 18 11C17.4393 11 16.9221 10.8457 16.4805 10.5786M21 8C21 6.34315 19.6569 5 18 5C17.4393 5 16.9221 5.15426 16.4805 5.42137M3 8C3 9.65685 4.34315 11 6 11C6.56066 11 7.07786 10.8457 7.51954 10.5786M3 8C3 6.34315 4.34315 5 6 5C6.56066 5 7.07786 5.15426 7.51954 5.42137" />
            </svg>
          </div>
        </div>

        {/* Total Tutors */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500">Tổng Gia Sư</p>
            <h3 className="text-3xl font-extrabold tracking-tight text-slate-900">{stats.totalTutors}</h3>
          </div>
          <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
          </div>
        </div>

        {/* Total Bookings */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500">Tổng Đặt Lịch</p>
            <h3 className="text-3xl font-extrabold tracking-tight text-slate-900">{stats.totalBookings}</h3>
          </div>
          <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500">Tổng Doanh Thu</p>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {formatCurrency(stats.totalRevenue || 0)}
            </h3>
          </div>
          <div className="w-12 h-12 bg-amber-50 border border-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Analytics Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue chart */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Báo cáo doanh thu hàng tháng</h3>
            <p className="text-xs text-slate-500 mb-6">Biểu đồ tổng doanh thu thanh toán VNPay thành công trong các tháng gần nhất.</p>
          </div>

          <div className="relative w-full h-[160px] flex items-center justify-center">
            {coordinates.length === 0 ? (
              <p className="text-sm text-slate-400">Không có dữ liệu biểu đồ.</p>
            ) : (
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                
                {/* Horizontal helper lines */}
                <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="#f1f5f9" strokeWidth={1} />
                <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="#f8fafc" strokeWidth={1} strokeDasharray="4 4" />
                <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="#f8fafc" strokeWidth={1} strokeDasharray="4 4" />

                {/* Area under curve */}
                {areaD && <path d={areaD} fill="url(#chartGradient)" />}

                {/* Curve line */}
                {pathD && <path d={pathD} fill="none" stroke="#4f46e5" strokeWidth={2.5} strokeLinecap="round" />}

                {/* Point dots */}
                {coordinates.map((p, i) => (
                  <g key={i}>
                    <circle cx={p.x} cy={p.y} r={4} fill="#4f46e5" stroke="#ffffff" strokeWidth={1.5} />
                    <text x={p.x} y={chartHeight - 4} fontSize={8} textAnchor="middle" fill="#94a3b8" fontWeight="bold">
                      {p.label}
                    </text>
                    <text x={p.x} y={p.y - 8} fontSize={8} textAnchor="middle" fill="#475569" fontWeight="bold">
                      {formatCurrency(p.val).replace('₫', '')}
                    </text>
                  </g>
                ))}
              </svg>
            )}
          </div>
        </div>

        {/* Short Activities panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Giao dịch gần đây</h3>
            <p className="text-xs text-slate-500 mb-6">Trạng thái đặt lớp học mới nhất.</p>
          </div>

          <div className="space-y-4 flex-1 overflow-y-auto max-h-[180px]">
            <div className="flex items-start gap-3 border-l-2 border-emerald-500 pl-3">
              <div>
                <p className="text-xs font-semibold text-slate-800">Đặt lớp thành công</p>
                <p className="text-[10px] text-slate-500">Mã giao dịch seed_001 đã thanh toán thành công VNPay</p>
              </div>
            </div>
            <div className="flex items-start gap-3 border-l-2 border-indigo-500 pl-3">
              <div>
                <p className="text-xs font-semibold text-slate-800">Gia sư kích hoạt</p>
                <p className="text-[10px] text-slate-500">Gia sư Tran Tutor đã cập nhật hồ sơ và hoạt động</p>
              </div>
            </div>
            <div className="flex items-start gap-3 border-l-2 border-amber-500 pl-3">
              <div>
                <p className="text-xs font-semibold text-slate-800">Mở tài khoản mới</p>
                <p className="text-[10px] text-slate-500">Học sinh Nguyen Student đã đăng ký tài khoản thành công</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
