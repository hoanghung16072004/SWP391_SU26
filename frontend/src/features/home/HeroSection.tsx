import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// Quick stats displayed below the search bar
const STATS = [
  { label: 'Gia sư', value: '500+' },
  { label: 'Học viên', value: '10.000+' },
  { label: 'Buổi học', value: '50.000+' },
  { label: 'Đánh giá ⭐', value: '4.9 / 5' },
];

export function HeroSection() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/tutors?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/tutors');
    }
  };

  return (
    <section className="relative w-full bg-slate-50 py-16 md:py-24 lg:py-32 px-6 overflow-hidden">
      {/* Decorative background blobs */}
      <div aria-hidden className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full opacity-40 blur-3xl pointer-events-none" />
      <div aria-hidden className="absolute -bottom-24 -right-24 w-96 h-96 bg-violet-100 rounded-full opacity-40 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">

        {/* Left content */}
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Nền tảng gia sư #1 Việt Nam
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-black">
            Tìm gia sư hoàn hảo{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
              cho hành trình học của bạn
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0">
            Học mọi môn học cùng gia sư chuyên nghiệp. Đặt lịch, theo dõi tiến độ và đạt mục tiêu cùng TutorFinder.
          </p>

          {/* Search form */}
          <div className="max-w-xl mx-auto lg:mx-0">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  id="hero-search"
                  className="w-full pl-11 pr-4 py-3.5 md:py-4 rounded-full border border-slate-300 focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10 shadow-sm bg-white"
                  placeholder="Bạn muốn học gì? (Toán, Anh văn, ...)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Tìm kiếm môn học"
                />
              </div>
              <button
                type="submit"
                id="hero-search-btn"
                className="bg-black text-white px-8 py-3.5 md:py-4 rounded-full font-medium hover:bg-slate-800 transition-colors shadow-md sm:w-auto w-full"
              >
                Tìm gia sư
              </button>
            </form>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
            <Link
              to="/auth/register"
              className="text-sm font-medium text-black border border-slate-300 rounded-full px-6 py-2.5 hover:bg-slate-100 transition-colors"
            >
              Đăng ký làm gia sư →
            </Link>
            <Link
              to="/job-board"
              className="text-sm font-medium text-slate-600 hover:text-black rounded-full px-6 py-2.5 transition-colors"
            >
              Xem bảng yêu cầu gia sư
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-4 border-t border-slate-200">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="text-2xl font-bold text-black">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right illustration */}
        <div className="flex-1 hidden lg:block">
          <div className="relative w-full h-[480px] rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden shadow-lg border border-slate-200 flex items-center justify-center">
            {/* Simple illustrative SVG */}
            <svg viewBox="0 0 400 350" className="w-4/5 h-4/5" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Whiteboard */}
              <rect x="60" y="30" width="280" height="200" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="60" y="30" width="280" height="32" rx="12" fill="#E2E8F0" />
              <circle cx="84" cy="46" r="6" fill="#F87171" />
              <circle cx="104" cy="46" r="6" fill="#FBBF24" />
              <circle cx="124" cy="46" r="6" fill="#34D399" />
              {/* Content on board */}
              <text x="100" y="110" fontFamily="sans-serif" fontSize="13" fill="#475569">f(x) = ax² + bx + c</text>
              <line x1="100" y1="130" x2="300" y2="130" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="100" y="155" fontFamily="sans-serif" fontSize="12" fill="#64748B">Δ = b² - 4ac</text>
              <text x="100" y="178" fontFamily="sans-serif" fontSize="12" fill="#64748B">x = (−b ± √Δ) / 2a</text>
              {/* Tutor figure */}
              <circle cx="80" cy="280" r="22" fill="#BFDBFE" />
              <text x="80" y="286" textAnchor="middle" fontFamily="sans-serif" fontSize="20">👩‍🏫</text>
              <rect x="58" y="302" width="44" height="8" rx="4" fill="#93C5FD" />
              {/* Student figure */}
              <circle cx="310" cy="280" r="22" fill="#DDD6FE" />
              <text x="310" y="286" textAnchor="middle" fontFamily="sans-serif" fontSize="20">🧑‍🎓</text>
              <rect x="288" y="302" width="44" height="8" rx="4" fill="#A5B4FC" />
              {/* Chat bubble */}
              <rect x="140" y="250" width="120" height="34" rx="10" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
              <text x="200" y="271" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fill="#1E293B">Rõ ràng lắm, cảm ơn! 🎉</text>
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}