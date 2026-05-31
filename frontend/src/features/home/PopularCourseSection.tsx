import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Course {
  id: string;
  title: string;
  description: string;
  author: string;
  price: number;
  studentsCount: number;
  thumbnail: string;
}

export function PopularCourseSection() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch: GET /api/courses?sort=popularity&pageSize=6
    const timer = setTimeout(() => {
      setCourses([
        {
          id: 'c1',
          title: 'Complete IELTS Preparation Course 2026',
          description: 'Master all four skills: Listening, Reading, Writing, and Speaking to achieve band 7.5+ in your next IELTS exam.',
          author: 'Tran Thi B',
          price: 99,
          studentsCount: 1250,
          thumbnail: '',
        },
        {
          id: 'c2',
          title: 'Advanced High School Math: Calculus & Algebra',
          description: 'A comprehensive guide for university entrance exams focusing on complex algebra and calculus concepts.',
          author: 'Nguyen Van A',
          price: 75,
          studentsCount: 840,
          thumbnail: '',
        },
        {
          id: 'c3',
          title: 'Beginner to Advanced Python Programming',
          description: 'Learn Python from scratch. Perfect for students looking to start their computer science journey with a solid foundation.',
          author: 'Hoang Le',
          price: 120,
          studentsCount: 2300,
          thumbnail: '',
        }
      ]);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto border-t border-slate-200 bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-3">Popular Courses</h2>
          <p className="text-slate-600 text-lg">Structured learning paths created by expert tutors.</p>
        </div>
        <Link to="/courses" className="text-black font-medium hover:underline inline-flex items-center gap-1 shrink-0">
          Browse all courses 
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm animate-pulse flex flex-col h-[400px]">
              <div className="h-48 bg-slate-200 w-full shrink-0"></div>
              <div className="p-5 flex flex-col flex-1">
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-slate-200 rounded w-5/6 mb-4"></div>
                <div className="flex justify-between items-center mt-auto">
                  <div className="h-6 bg-slate-200 rounded w-16"></div>
                  <div className="h-10 bg-slate-200 rounded-lg w-28"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center">
          <h3 className="text-xl font-semibold mb-2">No courses available</h3>
          <p className="text-slate-600 mb-6">Check back later for new learning materials.</p>
          <Link to="/tutors" className="inline-flex bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
            Browse Tutors Instead
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="h-48 bg-slate-100 relative flex items-center justify-center shrink-0">
                <svg className="w-12 h-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-lg leading-tight line-clamp-2 mb-2">{course.title}</h3>
                <p className="text-sm text-slate-600 line-clamp-2 mb-4">{course.description}</p>
                <div className="text-sm text-slate-500 mb-6 flex items-center gap-2">
                  <span className="font-medium text-slate-700">By {course.author}</span>
                  <span>•</span>
                  <span>{course.studentsCount.toLocaleString()} students</span>
                </div>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <div className="font-bold text-lg text-black">
                    ${course.price}
                  </div>
                  <Link to={`/courses/${course.id}`} className="bg-black text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                    View Course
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