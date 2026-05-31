import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export function HeroSection() {
  const [query, setQuery] = useState('');
  const [isSearchLoading] = useState(false); // Can be tied to remote autocomplete state later
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/tutors?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate(`/tutors`);
    }
  };

  return (
    <section className="relative w-full bg-slate-50 py-16 md:py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-black">
            Find the perfect tutor for your learning journey
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0">
            Master any subject with expert tutors. Book lessons, track progress, and achieve your goals with TutorFinder.
          </p>
          
          <div className="max-w-xl mx-auto lg:mx-0">
            {isSearchLoading ? (
              <div className="h-14 bg-slate-200 animate-pulse rounded-full w-full"></div>
            ) : (
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 md:py-4 rounded-full border border-slate-300 focus:outline-none focus:border-black focus:ring-1 focus:ring-black shadow-sm"
                    placeholder="What do you want to learn?"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search for a subject"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-black text-white px-8 py-3 md:py-4 rounded-full font-medium hover:bg-slate-800 transition-colors shadow-md sm:w-auto w-full"
                >
                  Find a Tutor
                </button>
              </form>
            )}
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
            <Link to="/auth/register" className="text-sm font-medium text-black border border-slate-300 rounded-full px-6 py-2 hover:bg-slate-100 transition-colors">
              Become a Tutor
            </Link>
            <Link to="/courses" className="text-sm font-medium text-slate-600 hover:text-black rounded-full px-6 py-2 transition-colors">
              Browse Courses &rarr;
            </Link>
          </div>
        </div>
        
        <div className="flex-1 hidden lg:block">
          <div className="relative w-full h-[500px] rounded-3xl bg-slate-200 overflow-hidden shadow-lg border border-slate-200">
             <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-100 flex items-center justify-center">
               {/* Render a teacher illustration SVG here or leave elegant fallback */}
               <svg className="w-48 h-48 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M12 14c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0-8c1.65 0 3 1.35 3 3s-1.35 3-3 3-3-1.35-3-3 1.35-3 3-3zm0 10c-3.31 0-10 1.66-10 5v2h20v-2c0-3.34-6.69-5-10-5zm-8 5c.41-1.16 3.65-3 8-3s7.59 1.84 8 3H4z" />
               </svg>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}