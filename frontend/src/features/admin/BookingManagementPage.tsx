import React, { useEffect, useState } from 'react';
import { adminApi, BookingSummary } from '../../services/api/adminApi';
import PageHeader from '../../components/layout/PageHeader';

export default function BookingManagementPage() {
  const [bookings, setBookings] = useState<BookingSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getBookings();
      setBookings(res.data);
      setError(null);
    } catch (err: any) {
      console.error('Failed to fetch bookings', err);
      setError('Không thể tải danh sách lịch đặt chỗ gia sư.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleUpdateStatus = async (bookingId: number, newStatus: string) => {
    try {
      setActionLoadingId(bookingId);
      await adminApi.updateBookingStatus(bookingId, newStatus);
      // Update local state
      setBookings((prev) =>
        prev.map((b) => (b.bookingId === bookingId ? { ...b, status: newStatus } : b))
      );
    } catch (err: any) {
      console.error('Failed to update booking status', err);
      alert('Không thể thay đổi trạng thái lịch đặt.');
    } finally {
      setActionLoadingId(null);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.tutorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý lịch đặt chỗ"
        description="Xem toàn bộ lịch sử đặt chỗ giữa Học sinh và Gia sư trên nền tảng, điều chỉnh trạng thái."
      />

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">
          <span>{error}</span>
        </div>
      )}

      {/* Filter panel */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between bg-white p-4 border border-slate-200 rounded-2xl shadow-sm">
        <div className="flex-1 max-w-sm relative">
          <input
            type="text"
            placeholder="Tìm theo tên học sinh, gia sư..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-slate-900 transition-colors"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:border-slate-900"
          >
            <option value="All">Tất cả trạng thái</option>
            <option value="Pending">Chờ duyệt (Pending)</option>
            <option value="Accepted">Đã chấp nhận (Accepted)</option>
            <option value="Rejected">Từ chối (Rejected)</option>
            <option value="Completed">Hoàn thành (Completed)</option>
            <option value="Cancelled">Đã hủy (Cancelled)</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-12 flex items-center justify-center">
            <span className="w-6 h-6 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-sm font-medium">
            Không tìm thấy lịch đặt chỗ nào phù hợp.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-bold text-slate-700 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Học Sinh</th>
                  <th className="px-6 py-4">Gia Sư</th>
                  <th className="px-6 py-4">Thời Gian Bắt Đầu</th>
                  <th className="px-6 py-4">Thời Gian Kết Thúc</th>
                  <th className="px-6 py-4">Trạng Thái</th>
                  <th className="px-6 py-4 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                {filteredBookings.map((b) => (
                  <tr key={b.bookingId} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-slate-900">{b.bookingId}</td>
                    <td className="px-6 py-4 text-slate-900">{b.studentName}</td>
                    <td className="px-6 py-4 text-slate-900">{b.tutorName}</td>
                    <td className="px-6 py-4">{formatDate(b.scheduleStart)}</td>
                    <td className="px-6 py-4">{formatDate(b.scheduleEnd)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold
                        ${b.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          b.status === 'Accepted' ? 'bg-blue-100 text-blue-800' :
                          b.status === 'Rejected' ? 'bg-rose-100 text-rose-800' :
                          b.status === 'Cancelled' ? 'bg-slate-100 text-slate-800' :
                          'bg-amber-100 text-amber-800'}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      {b.status === 'Pending' && (
                        <>
                          <button
                            disabled={actionLoadingId === b.bookingId}
                            onClick={() => handleUpdateStatus(b.bookingId, 'Accepted')}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-950 text-white hover:bg-slate-800 disabled:opacity-50"
                          >
                            Duyệt
                          </button>
                          <button
                            disabled={actionLoadingId === b.bookingId}
                            onClick={() => handleUpdateStatus(b.bookingId, 'Rejected')}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-rose-200 text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                          >
                            Từ chối
                          </button>
                        </>
                      )}
                      {(b.status === 'Accepted' || b.status === 'Pending') && (
                        <button
                          disabled={actionLoadingId === b.bookingId}
                          onClick={() => handleUpdateStatus(b.bookingId, 'Cancelled')}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                        >
                          Hủy lịch
                        </button>
                      )}
                      {b.status === 'Accepted' && (
                        <button
                          disabled={actionLoadingId === b.bookingId}
                          onClick={() => handleUpdateStatus(b.bookingId, 'Completed')}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          Hoàn thành
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}