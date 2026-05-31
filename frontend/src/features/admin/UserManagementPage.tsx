import React, { useEffect, useState } from 'react';
import { adminApi, UserSummary } from '../../services/api/adminApi';
import PageHeader from '../../components/layout/PageHeader';

export default function UserManagementPage() {
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getUsers();
      setUsers(res.data);
      setError(null);
    } catch (err: any) {
      console.error('Failed to fetch users', err);
      setError('Không thể tải danh sách người dùng.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdateStatus = async (userId: number, currentStatus: string) => {
    // Determine next status logically: Active -> Suspended -> Active
    const nextStatus = currentStatus === 'Active' ? 'Suspended' : 'Active';
    try {
      setActionLoadingId(userId);
      await adminApi.updateUserStatus(userId, nextStatus);
      // Update local state directly to avoid full page reload
      setUsers((prev) =>
        prev.map((u) => (u.userId === userId ? { ...u, status: nextStatus } : u))
      );
    } catch (err: any) {
      console.error('Failed to update status', err);
      alert('Không thể thay đổi trạng thái người dùng.');
    } finally {
      setActionLoadingId(null);
    }
  };

  // Filter and search logic
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role.toLowerCase() === roleFilter.toLowerCase();
    const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý người dùng"
        description="Xem danh sách tài khoản học sinh, gia sư và thay đổi trạng thái hoạt động."
      />

      {/* Error display */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-2">
          <span>{error}</span>
        </div>
      )}

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between bg-white p-4 border border-slate-200 rounded-2xl shadow-sm">
        <div className="flex-1 max-w-sm relative">
          <input
            type="text"
            placeholder="Tìm theo tên hoặc email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-slate-900 transition-colors"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex flex-wrap gap-3">
          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:border-slate-900"
          >
            <option value="All">Tất cả vai trò</option>
            <option value="Admin">Admin</option>
            <option value="Tutor">Gia sư</option>
            <option value="Student">Học sinh</option>
            <option value="Parent">Phụ huynh</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:border-slate-900"
          >
            <option value="All">Tất cả trạng thái</option>
            <option value="Active">Đang hoạt động</option>
            <option value="Suspended">Đang khóa</option>
            <option value="Inactive">Chưa kích hoạt</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-12 flex items-center justify-center">
            <span className="w-6 h-6 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-sm font-medium">
            Không tìm thấy người dùng nào phù hợp.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-bold text-slate-700 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Họ và Tên</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Vai Trò</th>
                  <th className="px-6 py-4">Trạng Thái</th>
                  <th className="px-6 py-4 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                {filteredUsers.map((u) => (
                  <tr key={u.userId} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-slate-900">{u.userId}</td>
                    <td className="px-6 py-4 text-slate-900">{u.fullName}</td>
                    <td className="px-6 py-4">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold
                        ${u.role === 'Admin' ? 'bg-purple-100 text-purple-800' : 
                          u.role === 'Tutor' ? 'bg-indigo-100 text-indigo-800' : 
                          'bg-blue-100 text-blue-800'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold
                        ${u.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 
                          u.status === 'Suspended' ? 'bg-rose-100 text-rose-800' : 
                          'bg-slate-100 text-slate-800'}`}>
                        {u.status === 'Active' ? 'Hoạt động' : u.status === 'Suspended' ? 'Đang khóa' : 'Vô hiệu hóa'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {u.role !== 'Admin' && (
                        <button
                          disabled={actionLoadingId === u.userId}
                          onClick={() => handleUpdateStatus(u.userId, u.status)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all disabled:opacity-50
                            ${u.status === 'Active'
                              ? 'border-rose-200 text-rose-600 hover:bg-rose-50'
                              : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'}`}
                        >
                          {actionLoadingId === u.userId ? (
                            <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin inline-block" />
                          ) : u.status === 'Active' ? (
                            'Khóa tài khoản'
                          ) : (
                            'Kích hoạt lại'
                          )}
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
