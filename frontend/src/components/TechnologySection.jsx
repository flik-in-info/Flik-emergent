import React from 'react';
import TechStackShowcase from './TechStackShowcase';

const TechnologySection = () => {
  return (
    <section
      id="technology"
      className="scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-[#F6F7F6] border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TechStackShowcase />
      </div>
    </section>
  );
};

export default TechnologySection;
