import React from 'react';
import { HeroSection } from './HeroSection';
import { SearchSection } from './SearchSection';
import { FeaturedTutorSection } from './FeaturedTutorSection';
import { PopularCourseSection } from './PopularCourseSection';
import { Footer } from '../../components/layout/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <main>
        <HeroSection />
        <SearchSection />
        <FeaturedTutorSection />
        <PopularCourseSection />
      
      </main>
    <Footer />
    </div>
  );
}
