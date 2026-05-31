import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-xl mb-4 text-black">TutorFinder</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            Discover top-rated tutors and professional courses to achieve your learning goals anywhere, anytime.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold text-black mb-4">Quick Links</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li><Link to="/" className="hover:text-black hover:underline transition-colors">Home</Link></li>
            <li><Link to="/tutors" className="hover:text-black hover:underline transition-colors">Find a Tutor</Link></li>
            <li><Link to="/courses" className="hover:text-black hover:underline transition-colors">Browse Courses</Link></li>
            <li><Link to="/jobs" className="hover:text-black hover:underline transition-colors">Job Board</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-black mb-4">Support</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li><Link to="/faq" className="hover:text-black hover:underline transition-colors">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-black hover:underline transition-colors">Contact Us</Link></li>
            <li><Link to="/terms" className="hover:text-black hover:underline transition-colors">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-black hover:underline transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-black mb-4">Newsletter</h4>
          <p className="text-sm text-slate-600 mb-3">Subscribe to get updates on new courses and top tutors.</p>
          <form className="flex flex-col gap-2" onSubmit={(e) => {
            e.preventDefault();
            // Add newsletter subscription logic here later
          }}>
            <input type="email" placeholder="Enter your email" required aria-label="Email address" className="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black bg-white" />
            <button type="submit" className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} TutorFinder. All rights reserved.
      </div>
    </footer>
  );
}