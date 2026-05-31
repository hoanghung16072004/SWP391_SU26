import React, { useState, useEffect } from 'react';

export interface FilterState {
  search: string;
  subject: string;
  minPrice: string;
  maxPrice: string;
}

interface TutorFilterPanelProps {
  initialFilters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export const TutorFilterPanel: React.FC<TutorFilterPanelProps> = ({ initialFilters, onFilterChange }) => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  // Sync when URL params change from outside
  useEffect(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  const handleChange = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange(filters);
  };

  const handleReset = () => {
    const defaultFilters = { search: '', subject: '', minPrice: '', maxPrice: '' };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 lg:sticky lg:top-24">
      <h2 className="text-lg font-bold text-black mb-5">Bộ lọc</h2>
      
      <form onSubmit={handleApply} className="space-y-6">
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-1.5">Tìm kiếm tên</label>
          <input
            type="text"
            id="search"
            value={filters.search}
            onChange={e => handleChange('search', e.target.value)}
            placeholder="Tên gia sư..."
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black bg-slate-50 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">Môn học</label>
          <select
            id="subject"
            value={filters.subject}
            onChange={e => handleChange('subject', e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black bg-slate-50 transition-colors"
          >
            <option value="">Tất cả môn học</option>
            <option value="Toán">Toán</option>
            <option value="Lý">Vật lý</option>
            <option value="Hóa">Hóa học</option>
            <option value="Tiếng Anh">Tiếng Anh</option>
            <option value="Lập trình">Lập trình</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Giá theo giờ (USD)</label>
          <div className="flex items-center gap-2">
            <input type="number" placeholder="Tối thiểu" value={filters.minPrice} onChange={e => handleChange('minPrice', e.target.value)} min="0" className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black bg-slate-50 transition-colors" />
            <span className="text-slate-500">-</span>
            <input type="number" placeholder="Tối đa" value={filters.maxPrice} onChange={e => handleChange('maxPrice', e.target.value)} min="0" className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black bg-slate-50 transition-colors" />
          </div>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <button type="submit" className="w-full px-4 py-2.5 text-sm font-medium text-white bg-black hover:bg-slate-800 rounded-lg transition-colors">
            Áp dụng
          </button>
          <button type="button" onClick={handleReset} className="w-full px-4 py-2 text-sm font-medium text-slate-600 hover:text-black hover:bg-slate-100 rounded-lg transition-colors">
            Xóa bộ lọc
          </button>
        </div>
      </form>
    </div>
  );
};