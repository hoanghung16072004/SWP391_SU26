import React from 'react';
import { Link } from 'react-router-dom';
import { Tutor } from '../../services/api/tutorApi';

interface TutorCardProps {
  tutor: Tutor;
}

export const TutorCard: React.FC<TutorCardProps> = ({ tutor }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {tutor.avatarUrl ? (
            <img src={tutor.avatarUrl} alt={tutor.fullName} className="w-14 h-14 rounded-full object-cover shrink-0 border border-slate-100" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-xl font-bold text-slate-500 shrink-0">
              {tutor.fullName.charAt(0)}
            </div>
          )}
          <div>
            <h3 className="font-semibold text-lg leading-tight flex items-center gap-1 text-black">
              {tutor.fullName}
              {tutor.isVerified && (
                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20" aria-label="Đã xác thực">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </h3>
            <div className="flex items-center text-sm text-slate-500 mt-1">
              <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-medium text-slate-700">{tutor.rating.toFixed(1)}</span>
              <span className="ml-1">({tutor.reviewCount} đánh giá)</span>
            </div>
          </div>
        </div>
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
        <div className="font-bold text-lg text-black">
          ${tutor.hourlyRate} <span className="text-slate-500 text-sm font-normal">/ giờ</span>
        </div>
        <Link to={`/tutors/${tutor.id}`} className="bg-black text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
          Xem hồ sơ
        </Link>
      </div>
    </div>
  );
};