import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Tutor {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  subjects: string[];
  bio: string;
  price: number;
  isVerified: boolean;
}

export function FeaturedTutorSection() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch: GET /api/tutors?featured=true&pageSize=4
    const timer = setTimeout(() => {
      setTutors([
        {
          id: '1',
          name: 'Nguyen Van A',
          avatar: '',
          rating: 4.9,
          subjects: ['Mathematics', 'Physics'],
          bio: 'Experienced math teacher with 5 years of tutoring high school students and preparing them for university exams.',
          price: 20,
          isVerified: true,
        },
        {
          id: '2',
          name: 'Tran Thi B',
          avatar: '',
          rating: 4.8,
          subjects: ['English (IELTS)'],
          bio: 'IELTS 8.5 certified professional, specialized in teaching conversational speaking and advanced writing skills.',
          price: 25,
          isVerified: true,
        },
        {
          id: '3',
          name: 'Le Van C',
          avatar: '',
          rating: 4.7,
          subjects: ['Chemistry', 'Biology'],
          bio: 'Passionate about science and helping students understand complex organic chemistry concepts intuitively.',
          price: 18,
          isVerified: false,
        },
        {
          id: '4',
          name: 'Pham Thi D',
          avatar: '',
          rating: 5.0,
          subjects: ['Literature', 'History'],
          bio: 'Dedicated literature teacher. Bringing history alive through interactive storytelling and detailed analysis.',
          price: 15,
          isVerified: true,
        }
      ]);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-3">Featured Tutors</h2>
          <p className="text-slate-600 text-lg">Learn from our highest-rated and verified educators.</p>
        </div>
        <Link to="/tutors" className="text-black font-medium hover:underline inline-flex items-center gap-1 shrink-0">
          View all tutors 
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 p-5 shadow-sm animate-pulse flex flex-col h-[320px]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-slate-200 shrink-0"></div>
                <div className="flex-1">
                  <div className="h-5 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
              </div>
              <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6 mb-4"></div>
              <div className="flex gap-2 mb-auto">
                <div className="h-6 bg-slate-200 rounded-full w-16"></div>
                <div className="h-6 bg-slate-200 rounded-full w-20"></div>
              </div>
              <div className="h-10 bg-slate-200 rounded-lg w-full mt-4"></div>
            </div>
          ))}
        </div>
      ) : tutors.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center">
          <h3 className="text-xl font-semibold mb-2">No featured tutors available</h3>
          <p className="text-slate-600 mb-6">We couldn't find any featured tutors at the moment.</p>
          <Link to="/tutors" className="inline-flex bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
            Search All Tutors
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tutors.map((tutor) => (
            <div key={tutor.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-xl font-bold text-slate-500 shrink-0">
                    {tutor.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg leading-tight flex items-center gap-1">
                      {tutor.name}
                      {tutor.isVerified && (
                        <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20" aria-label="Verified">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </h3>
                    <div className="flex items-center text-sm text-slate-500 mt-1">
                      <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {tutor.rating.toFixed(1)}
                    </div>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-red-500 transition-colors" aria-label={`Favorite ${tutor.name}`}>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {tutor.subjects.map(subject => (
                  <span key={subject} className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full font-medium">
                    {subject}
                  </span>
                ))}
              </div>
              
              <p className="text-sm text-slate-600 line-clamp-3 mb-6 flex-1">
                {tutor.bio}
              </p>
              
              <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                <div className="font-semibold">
                  ${tutor.price} <span className="text-slate-500 text-sm font-normal">/ hr</span>
                </div>
                <div className="flex gap-2">
                  <Link to={`/tutors/${tutor.id}`} className="text-black font-medium text-sm hover:underline px-2 py-2">
                    Profile
                  </Link>
                  <Link to={`/book/${tutor.id}`} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                    Book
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