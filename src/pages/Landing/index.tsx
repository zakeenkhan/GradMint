import React, { useEffect } from 'react';
import Hero from './Hero';
import ProblemSolution from './ProblemSolution';
import HowItWorks from './HowItWorks';
import Features from './Features';
import Testimonials from './Testimonials';
import CTA from './CTA';
import ScrollButton from '../../components/ScrollButton';

const Landing: React.FC = () => {
  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <Hero />
      <ProblemSolution />
      <HowItWorks />
      <Features />
      <Testimonials />
      <CTA />
      <ScrollButton />
    </div>
  );
};

export default Landing;
