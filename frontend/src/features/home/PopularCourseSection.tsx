import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../../services/api/axiosClient';
import { CourseSummary } from '../../types/course';

// Fallback mock courses displayed when API is unavailable
const MOCK_COURSES: CourseSummary[] = [
  {
    courseId: 1,
    tutorId: 2,
    title: 'Luyện thi IELTS toàn diện 2026',
    description: 'Chinh phục cả 4 kỹ năng: Nghe, Đọc, Viết và Nói để đạt band 7.5+ trong kỳ thi IELTS tiếp theo.',
    price: 2500000,
  },
  {
    courseId: 2,
    tutorId: 1,
    title: 'Toán nâng cao: Giải tích và Đại số',
    description: 'Hướng dẫn toàn diện cho kỳ thi đại học, tập trung vào đại số phức tạp và giải tích.',
    price: 1800000,
  },
  {
    courseId: 3,
    tutorId: 5,
    title: 'Lập trình Python từ cơ bản đến nâng cao',
    description: 'Học Python từ đầu. Phù hợp cho học sinh muốn bắt đầu hành trình khoa học máy tính.',
    price: 3200000,
  },
];

// Format price in VND
const formatVnd = (amount: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

export function PopularCourseSection() {
  const [courses, setCourses] = useState<CourseSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [usedMock, setUsedMock] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadCourses = async () => {
      try {
        // GET /api/courses  (public endpoint per spec)
        const res = await axiosClient.get<{ items: CourseSummary[]; total: number } | CourseSummary[]>('/courses');
        if (!cancelled) {
          // Backend may return either { items, total } or a plain array
          const items = Array.isArray(res.data)
            ? res.data
            : (res.data as any).items ?? [];
          if (items.length > 0) {
            setCourses(items.slice(0, 6));
          } else {
            setCourses(MOCK_COURSES);
            setUsedMock(true);
          }
        }
      } catch {
        if (!cancelled) {
          setCourses(MOCK_COURSES);
          setUsedMock(true);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    loadCourses();
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto border-t border-slate-200 bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-3">Khóa học phổ biến</h2>
          <p className="text-slate-600 text-lg">
            Lộ trình học có cấu trúc được tạo bởi gia sư chuyên nghiệp.
            {usedMock && (
              <span className="ml-2 text-xs text-slate-400">(Dữ liệu mẫu)</span>
            )}
          </p>
        </div>
        <Link to="/courses" className="text-black font-medium hover:underline inline-flex items-center gap-1 shrink-0">
          Xem tất cả khóa học
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm animate-pulse flex flex-col h-[360px]">
              <div className="h-48 bg-slate-200 w-full shrink-0" />
              <div className="p-5 flex flex-col flex-1">
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-3" />
                <div className="h-4 bg-slate-200 rounded w-full mb-2" />
                <div className="h-4 bg-slate-200 rounded w-5/6 mb-4" />
                <div className="flex justify-between items-center mt-auto">
                  <div className="h-6 bg-slate-200 rounded w-24" />
                  <div className="h-10 bg-slate-200 rounded-lg w-28" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center">
          <h3 className="text-xl font-semibold mb-2">Chưa có khóa học</h3>
          <p className="text-slate-600 mb-6">Quay lại sau để xem tài liệu học tập mới.</p>
          <Link to="/tutors" className="inline-flex bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
            Tìm gia sư thay thế
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.courseId} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
              {/* Thumbnail placeholder */}
              <div className="h-48 bg-slate-100 relative flex items-center justify-center shrink-0">
                <svg className="w-12 h-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-base leading-tight line-clamp-2 mb-2">{course.title}</h3>
                <p className="text-sm text-slate-600 line-clamp-2 mb-4">{course.description}</p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <div className="font-bold text-base text-black">
                    {formatVnd(course.price)}
                  </div>
                  <Link
                    to={`/courses/${course.courseId}`}
                    className="bg-black text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                  >
                    Xem khóa học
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