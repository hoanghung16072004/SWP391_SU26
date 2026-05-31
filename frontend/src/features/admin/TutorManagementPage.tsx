import React, { useEffect, useState } from 'react';
import { adminApi, TutorVerificationSummary } from '../../services/api/adminApi';
import PageHeader from '../../components/layout/PageHeader';

export default function TutorManagementPage() {
  const [tutors, setTutors] = useState<TutorVerificationSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);

  const fetchTutors = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getVerificationRequests();
      setTutors(res.data);
      setError(null);
    } catch (err: any) {
      console.error('Failed to fetch tutors list', err);
      setError('Không thể tải danh sách gia sư và yêu cầu xác minh.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTutors();
  }, []);

  const handleVerifyStatus = async (tutorId: number, status: 'Verified' | 'Rejected') => {
    try {
      setActionLoadingId(tutorId);
      await adminApi.updateVerificationStatus(tutorId, status);
      // Update local state directly
      setTutors((prev) =>
        prev.map((t) => (t.tutorId === tutorId ? { ...t, verificationStatus: status } : t))
      );
    } catch (err: any) {
      console.error('Failed to update verification status', err);
      alert('Không thể cập nhật trạng thái xác minh gia sư.');
    } finally {
      setActionLoadingId(null);
    }
  };

  const filteredTutors = tutors.filter((t) => {
    const matchesSearch =
      t.tutorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.subjects && t.subjects.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || t.verificationStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý gia sư"
        description="Phê duyệt hồ sơ gia sư đăng ký, quản lý môn học, mức giá và trạng thái xác thực."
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
            placeholder="Tìm theo tên, email, môn học..."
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
            <option value="Verified">Đã duyệt (Verified)</option>
            <option value="Rejected">Từ chối (Rejected)</option>
          </select>
        </div>
      </div>

      {/* Grid List */}
      {isLoading ? (
        <div className="p-12 flex items-center justify-center">
          <span className="w-6 h-6 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
        </div>
      ) : filteredTutors.length === 0 ? (
        <div className="bg-white p-12 text-center text-slate-400 border border-slate-200 rounded-2xl shadow-sm text-sm font-medium">
          Không tìm thấy hồ sơ gia sư nào phù hợp.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTutors.map((t) => (
            <div key={t.tutorProfileId} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden">
              
              {/* Top border status indicator */}
              <div className={`absolute top-0 left-0 right-0 h-1.5
                ${t.verificationStatus === 'Verified' ? 'bg-emerald-500' :
                  t.verificationStatus === 'Rejected' ? 'bg-rose-500' :
                  'bg-amber-500 animate-pulse'}`} />

              <div className="space-y-4">
                {/* Header */}
                <div className="flex justify-between items-start pt-1">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{t.tutorName}</h3>
                    <p className="text-xs text-slate-500 font-medium">{t.email}</p>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold
                    ${t.verificationStatus === 'Verified' ? 'bg-emerald-500/10 text-emerald-700' :
                      t.verificationStatus === 'Rejected' ? 'bg-rose-500/10 text-rose-700' :
                      'bg-amber-500/10 text-amber-700 animate-pulse'}`}>
                    ● {t.verificationStatus === 'Verified' ? 'Đã duyệt' : t.verificationStatus === 'Rejected' ? 'Từ chối' : 'Chờ duyệt'}
                  </span>
                </div>

                {/* Info List */}
                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl">
                  <div>
                    <p className="text-slate-400 font-semibold mb-0.5">Môn học</p>
                    <p className="text-slate-700 font-bold">{t.subjects || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 font-semibold mb-0.5">Mức giá / giờ</p>
                    <p className="text-slate-700 font-bold">{t.pricePerHour ? formatCurrency(t.pricePerHour) : 'Chưa cập nhật'}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-slate-100">
                {t.verificationStatus !== 'Verified' && (
                  <button
                    disabled={actionLoadingId === t.tutorId}
                    onClick={() => handleVerifyStatus(t.tutorId, 'Verified')}
                    className="px-4 py-2 bg-slate-950 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-50"
                  >
                    Duyệt hồ sơ
                  </button>
                )}
                {t.verificationStatus !== 'Rejected' && (
                  <button
                    disabled={actionLoadingId === t.tutorId}
                    onClick={() => handleVerifyStatus(t.tutorId, 'Rejected')}
                    className="px-4 py-2 border border-rose-200 text-rose-600 rounded-xl text-xs font-semibold hover:bg-rose-50 transition-colors disabled:opacity-50"
                  >
                    Từ chối
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
