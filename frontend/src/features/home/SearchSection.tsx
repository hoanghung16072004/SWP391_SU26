import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function SearchSection() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (subject) params.append('subject', subject);
    if (price) params.append('price', price);
    if (location) params.append('location', location);
    
    navigate(`/tutors?${params.toString()}`);
  };

  return (
    <section className="border-b border-slate-200 bg-white sticky top-0 z-10 hidden md:block">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center gap-4">
        <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Advanced Filters</span>
        
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <select 
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="border border-slate-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black bg-white" 
            aria-label="Subject"
          >
            <option value="">Any Subject</option>
            <option value="math">Mathematics</option>
            <option value="english">English</option>
            <option value="science">Science</option>
          </select>
          
          <select 
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border border-slate-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black bg-white" 
            aria-label="Price range"
          >
            <option value="">Any Price</option>
            <option value="0-50">Under $50/hr</option>
            <option value="50-100">$50 - $100/hr</option>
            <option value="100+">Above $100/hr</option>
          </select>
          
          <select 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border border-slate-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black bg-white" 
            aria-label="Location format"
          >
            <option value="">Any Location</option>
            <option value="online">Online</option>
            <option value="in-person">In-person</option>
          </select>
        </div>
        
        <div className="flex items-center gap-2">
           <button 
             onClick={() => { setSubject(''); setPrice(''); setLocation(''); }}
             className="text-slate-500 hover:text-black text-sm px-3 py-2 transition-colors"
           >
             Clear
           </button>
           <button 
             onClick={handleSearch}
             className="bg-black text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
           >
             Search Tutors
           </button>
        </div>
      </div>
    </section>
  );
}