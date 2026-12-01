import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { telemetry } from '../utils/telemetry';

const FAQ_ITEMS = [
  {
    category: 'Sample Flat Economics',
    question: 'How does Flik Explorer replace a physical sample flat?',
    answer:
      'Physical sample flats typically cost ₹2 to ₹5 crore and require 3 to 6 months to build, yet showcase only one fixed ground-level apartment layout with zero residual value post-sellout. Flik Explorer lets buyers walk through every floor altitude, inspect any unit layout, test morning-to-dusk lighting, and compare finishes interactively in their browser.',
  },
  {
    category: 'NRI & Remote Sales',
    question: 'Can overseas and NRI buyers inspect projects without installing an app?',
    answer:
      'Yes. Flik streams directly across standard web browsers on iPhones, Android phones, tablets, laptops, and sales lounge displays. Buyers across Dubai, London, Singapore, and the US walk the property remotely without plugins or headsets.',
  },
  {
    category: 'Deployment Timeline',
    question: 'How quickly does a new residential launch go live?',
    answer:
      'Deployments go live within 2 to 4 weeks once your CAD drawings, BIM models, and interior finish schedules are shared, allowing pre-launch sales months ahead of superstructure progress.',
  },
  {
    category: 'Ongoing Updates',
    question: 'Can the 3D project evolve across phases and specification updates?',
    answer:
      'Yes. Unlike concrete walls locked after fit-out, new tower phases, revised amenity decks, and updated interior schedules sync across your gallery screens and digital share links.',
  },
  {
    category: 'Commercial Model',
    question: 'How is Flik Explorer priced for residential developers?',
    answer:
      'Flik operates on per-project B2B licensing rather than per-seat software fees, matching how developers budget residential launch and experience center marketing.',
  },
  {
    category: 'Buyer Conversion',
    question: 'How does an interactive platform differ from pre-rendered videos or 360 panoramas?',
    answer:
      'Pre-rendered videos follow one scripted path and show one configuration. Flik puts buyers and advisors in direct control of floor altitude, balcony sightlines, and interior finishes so site visits serve as confident final confirmations.',
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    const next = openIndex === idx ? -1 : idx;
    setOpenIndex(next);
    if (next !== -1 && FAQ_ITEMS[next]) {
      telemetry.faqExpanded(FAQ_ITEMS[next].question, FAQ_ITEMS[next].category);
    }
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-white border-b border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="text-3xl sm:text-5xl font-medium text-[#0A0B0A] tracking-[-0.035em] leading-[1.04]">
              Questions from development teams.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
              Practical answers covering sample-flat cost replacement, NRI access, CAD turnaround, and per-project licensing.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-b border-black/15 divide-y divide-black/10">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left min-h-[54px] py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#0A0B0A] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#0A0B0A]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-5 text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
