import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { tutorApi, Tutor } from '../../services/api/tutorApi';

// Fallback mock data displayed when API is unavailable / still being developed
const MOCK_TUTORS: Tutor[] = [
  {
    id: '1',
    userId: '1',
    fullName: 'Nguyễn Văn A',
    avatarUrl: null,
    rating: 4.9,
    reviewCount: 48,
    subjects: ['Toán học', 'Vật lý'],
    bio: 'Gia sư toán học kinh nghiệm 5 năm, chuyên luyện thi đại học và chứng chỉ quốc tế.',
    hourlyRate: 250000,
    isVerified: true,
  },
  {
    id: '2',
    userId: '2',
    fullName: 'Trần Thị B',
    avatarUrl: null,
    rating: 4.8,
    reviewCount: 36,
    subjects: ['Tiếng Anh (IELTS)'],
    bio: 'Chứng chỉ IELTS 8.5, chuyên luyện kỹ năng nói và viết học thuật cho học sinh, sinh viên.',
    hourlyRate: 300000,
    isVerified: true,
  },
  {
    id: '3',
    userId: '3',
    fullName: 'Lê Văn C',
    avatarUrl: null,
    rating: 4.7,
    reviewCount: 22,
    subjects: ['Hóa học', 'Sinh học'],
    bio: 'Đam mê khoa học, giúp học sinh hiểu sâu các khái niệm hoá học hữu cơ một cách trực quan.',
    hourlyRate: 200000,
    isVerified: false,
  },
  {
    id: '4',
    userId: '4',
    fullName: 'Phạm Thị D',
    avatarUrl: null,
    rating: 5.0,
    reviewCount: 61,
    subjects: ['Ngữ văn', 'Lịch sử'],
    bio: 'Giáo viên văn học tận tâm, truyền cảm hứng qua phân tích tác phẩm và kể chuyện tương tác.',
    hourlyRate: 180000,
    isVerified: true,
  },
];

// Format price in VND locale
const formatVnd = (amount: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

export function FeaturedTutorSection() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [usedMock, setUsedMock] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadTutors = async () => {
      try {
        // GET /api/tutors?pageSize=4  (public endpoint – no auth required per spec)
        const data = await tutorApi.getTutors({ pageSize: 4 });
        if (!cancelled) {
          if (data.items.length > 0) {
            setTutors(data.items);
          } else {
            // API responded but empty – show mock for demo purposes
            setTutors(MOCK_TUTORS);
            setUsedMock(true);
          }
        }
      } catch {
        // API not yet available → fall back to mock data
        if (!cancelled) {
          setTutors(MOCK_TUTORS);
          setUsedMock(true);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    loadTutors();
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-3">Gia sư nổi bật</h2>
          <p className="text-slate-600 text-lg">
            Học cùng những gia sư được đánh giá cao và đã xác minh.
            {usedMock && (
              <span className="ml-2 text-xs text-slate-400">(Dữ liệu mẫu)</span>
            )}
          </p>
        </div>
        <Link to="/tutors" className="text-black font-medium hover:underline inline-flex items-center gap-1 shrink-0">
          Xem tất cả gia sư
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {isLoading ? (
        /* Skeleton */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 p-5 shadow-sm animate-pulse flex flex-col h-[320px]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-slate-200 shrink-0" />
                <div className="flex-1">
                  <div className="h-5 bg-slate-200 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-slate-200 rounded w-1/2" />
                </div>
              </div>
              <div className="h-4 bg-slate-200 rounded w-full mb-2" />
              <div className="h-4 bg-slate-200 rounded w-5/6 mb-4" />
              <div className="flex gap-2 mb-auto">
                <div className="h-6 bg-slate-200 rounded-full w-16" />
                <div className="h-6 bg-slate-200 rounded-full w-20" />
              </div>
              <div className="h-10 bg-slate-200 rounded-lg w-full mt-4" />
            </div>
          ))}
        </div>
      ) : tutors.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center">
          <h3 className="text-xl font-semibold mb-2">Chưa có gia sư nổi bật</h3>
          <p className="text-slate-600 mb-6">Hiện tại chưa có gia sư nào được hiển thị.</p>
          <Link to="/tutors" className="inline-flex bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
            Tìm kiếm gia sư
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tutors.map((tutor) => (
            <div key={tutor.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col">

              {/* Avatar + Name */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {tutor.avatarUrl ? (
                    <img
                      src={tutor.avatarUrl}
                      alt={tutor.fullName}
                      className="w-14 h-14 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-xl font-bold text-slate-500 shrink-0">
                      {tutor.fullName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-base leading-tight flex items-center gap-1">
                      {tutor.fullName}
                      {tutor.isVerified && (
                        <svg className="w-4 h-4 text-blue-600 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-label="Đã xác minh">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </h3>
                    {/* Rating */}
                    <div className="flex items-center text-sm text-slate-500 mt-1">
                      <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {tutor.rating.toFixed(1)}
                      <span className="ml-1 text-xs text-slate-400">({tutor.reviewCount})</span>
                    </div>
                  </div>
                </div>
                {/* Favorite button */}
                <button className="text-slate-400 hover:text-red-500 transition-colors" aria-label={`Yêu thích ${tutor.fullName}`}>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              {/* Subjects */}
              <div className="flex flex-wrap gap-2 mb-4">
                {tutor.subjects.map((subject) => (
                  <span key={subject} className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full font-medium">
                    {subject}
                  </span>
                ))}
              </div>

              {/* Bio */}
              <p className="text-sm text-slate-600 line-clamp-3 mb-6 flex-1">{tutor.bio}</p>

              {/* Price + CTA */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                <div className="font-semibold text-sm">
                  {formatVnd(tutor.hourlyRate)}<span className="text-slate-500 font-normal"> / giờ</span>
                </div>
                <div className="flex gap-2">
                  <Link to={`/tutors/${tutor.id}`} className="text-black font-medium text-sm hover:underline px-2 py-2">
                    Hồ sơ
                  </Link>
                  <Link to={`/booking?tutorId=${tutor.id}`} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                    Đặt lịch
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}