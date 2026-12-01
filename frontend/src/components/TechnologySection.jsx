import React from 'react';
import TechStackShowcase from './TechStackShowcase';

const TechnologySection = () => {
  return (
    <section
      id="technology"
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-[#F7F8F7] border-b border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <TechStackShowcase />
      </div>
    </section>
  );
};

export default TechnologySection;
