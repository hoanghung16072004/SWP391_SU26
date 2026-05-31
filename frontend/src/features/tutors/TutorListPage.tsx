import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { tutorApi, Tutor } from '../../services/api/tutorApi';
import { TutorCard } from '../../features/tutors/TutorCard';
import { TutorFilterPanel, FilterState } from '../../features/tutors/TutorFilterPanel';

const PAGE_SIZE = 12;

export default function TutorListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const initialFilters: FilterState = {
    search: searchParams.get('q') || searchParams.get('search') || '',
    subject: searchParams.get('subject') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
  };
  
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  const fetchTutors = async (filters: FilterState, page: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await tutorApi.getTutors({
        search: filters.search || undefined,
        subject: filters.subject || undefined,
        minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
        maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
        page,
        pageSize: PAGE_SIZE,
      });
      setTutors(response.items);
      setTotal(response.total);
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra khi tải danh sách gia sư.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTutors(initialFilters, currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleFilterChange = (newFilters: FilterState) => {
    const params = new URLSearchParams();
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.subject) params.set('subject', newFilters.subject);
    if (newFilters.minPrice) params.set('minPrice', newFilters.minPrice);
    if (newFilters.maxPrice) params.set('maxPrice', newFilters.maxPrice);
    params.set('page', '1');
    setSearchParams(params);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="font-sans">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-black mb-3">Tìm kiếm Gia sư</h1>
        <p className="text-slate-600 text-lg">Khám phá và kết nối với các gia sư hàng đầu phù hợp với bạn.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <aside className="w-full lg:w-72 shrink-0">
          <TutorFilterPanel initialFilters={initialFilters} onFilterChange={handleFilterChange} />
        </aside>

        <main className="flex-1 w-full">
          {error ? (
            <div className="bg-red-50 text-red-600 p-8 rounded-2xl border border-red-100 text-center flex flex-col items-center justify-center">
              <svg className="w-12 h-12 mb-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              <p className="font-medium text-lg">{error}</p>
              <button onClick={() => fetchTutors(initialFilters, currentPage)} className="mt-6 px-6 py-2.5 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors">
                Thử lại
              </button>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-2xl border border-slate-200 p-5 shadow-sm animate-pulse flex flex-col h-[320px] bg-white">
                  <div className="flex items-center gap-4 mb-4"><div className="w-14 h-14 rounded-full bg-slate-200 shrink-0"></div><div className="flex-1"><div className="h-5 bg-slate-200 rounded w-3/4 mb-2"></div><div className="h-4 bg-slate-200 rounded w-1/2"></div></div></div>
                  <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded w-5/6 mb-4"></div>
                  <div className="flex gap-2 mb-auto"><div className="h-6 bg-slate-200 rounded-full w-16"></div><div className="h-6 bg-slate-200 rounded-full w-20"></div></div>
                  <div className="h-10 bg-slate-200 rounded-lg w-full mt-4"></div>
                </div>
              ))}
            </div>
          ) : tutors.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
              <svg className="w-16 h-16 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <h3 className="text-xl font-semibold mb-2 text-black">Không tìm thấy gia sư</h3>
              <p className="text-slate-600 mb-6 max-w-md">Rất tiếc, không có gia sư nào phù hợp với tiêu chí tìm kiếm hiện tại. Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm.</p>
              <button onClick={() => handleFilterChange({ search: '', subject: '', minPrice: '', maxPrice: '' })} className="inline-flex bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                Xóa tất cả bộ lọc
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {tutors.map(tutor => (
                  <TutorCard key={tutor.id} tutor={tutor} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Previous page"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
                  <div className="flex items-center gap-1">{Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) ? (<button key={page} onClick={() => handlePageChange(page)} className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${currentPage === page ? 'bg-black text-white' : 'text-slate-700 hover:bg-slate-100'}`}>{page}</button>) : ((page === currentPage - 2 || page === currentPage + 2) ? <span key={page} className="text-slate-400 px-1">...</span> : null))}</div>
                  <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Next page"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
