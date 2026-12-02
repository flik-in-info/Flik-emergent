import React, { useState, useEffect } from 'react';
import { images } from '../data/mock';
import { Button } from './ui/button';
import { useDemoDialog } from '../context/DemoDialogContext';
import { telemetry } from '../utils/telemetry';

const CAPABILITIES = [
  {
    id: 'platform',
    tab: 'Floor & Elevation Views',
    title: 'Walk every floor before structure completes',
    description:
      'Replace one ground-floor sample flat with interactive exploration across all configurations, elevations, and balcony sightlines.',
    image: images.dusk,
    imageAlt: 'High-floor Mumbai apartment interior overlooking illuminated coastline at dusk',
    caption: 'Unified platform running on lounge screens, sales iPads, and remote buyer browsers',
    points: [
      {
        title: 'Every floor altitude live',
        detail: 'Switch instantly between podium levels, mid-rise units, and penthouse floors.',
      },
      {
        title: 'Surrounding skyline geometry',
        detail: 'Accurate surrounding blocks and ocean or city sightlines from each balcony.',
      },
      {
        title: 'Live inventory context',
        detail: 'Guide buyers cleanly across available tower lines without static slide decks.',
      },
    ],
  },
  {
    id: 'visualization',
    tab: 'Finishes & Daylight',
    title: 'Compare interior stones and sun angles on demand',
    description:
      'Give buyers certainty by letting them swap marbles, timber tones, and daylight timing directly inside each room.',
    image: images.daylight,
    imageAlt: 'Natural daylight streaming across marble flooring inside modern apartment suite',
    caption: 'Interactive interior material switching and solar timing inside the living space',
    points: [
      {
        title: 'Material finish library',
        detail: 'Toggle verified marbles, hardwood floors, fixtures, and lighting presets smoothly.',
      },
      {
        title: 'Morning to dusk sunlight',
        detail: 'Inspect exact east and west sun paths across rooms before committing capital.',
      },
      {
        title: 'Consistent photoreal craft',
        detail: 'Built directly from architectural drawings rather than stylized generic renders.',
      },
    ],
  },
  {
    id: 'intelligence',
    tab: 'Urban Context',
    title: 'Show exact plot orientation and arterial access',
    description:
      'Help outstation families and NRI decision-makers understand neighborhood roads, views, and directional facing immediately.',
    image: images.tower,
    imageAlt: 'Residential tower integrated cleanly within coastal Mumbai skyline context',
    caption: 'Anchored geospatial surroundings eliminating guesswork on location and view corridors',
    points: [
      {
        title: 'East / West directional clarity',
        detail: 'Verify sunrise orientation, cross-ventilation corridors, and facade spacing.',
      },
      {
        title: 'Faster stakeholder alignment',
        detail: 'Reduce repeat exploratory site visits by turning site visits into final confirmations.',
      },
      {
        title: 'Built for high-ticket launches',
        detail: 'Designed specifically around ₹1 crore to ₹10 crore+ residential buyer decisions.',
      },
    ],
  },
  {
    id: 'teams',
    tab: 'Sales Gallery & NRI',
    title: 'One link at your experience center and overseas',
    description:
      'Advisors run guided tours inside flagship sales lounges while overseas buyers walk the exact same property remotely.',
    image: images.showroom,
    imageAlt: 'Flik sales lounge multi-screen presentation wall',
    caption: 'Curved sales lounge display synchronization paired with zero-download NRI web links',
    points: [
      {
        title: 'Zero downloads or VR headsets required',
        detail: 'Open full walkthrough links in Safari or Chrome across mobile, iPad, or desktop.',
      },
      {
        title: 'Built for NRI families',
        detail: 'Buyers in Dubai, London, Singapore, and the US inspect projects alongside family in India.',
      },
      {
        title: 'Updatable across phases',
        detail: 'Refresh new tower phases, lobbies, and material schedules as construction progresses.',
      },
    ],
  },
];

const PlatformStudio = () => {
  const { open: openDemoDialog } = useDemoDialog();
  const [activeId, setActiveId] = useState('platform');

  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash;
      if (h === '#intelligence') setActiveId('intelligence');
      else if (h === '#capabilities') setActiveId('visualization');
      else if (h === '#teams') setActiveId('teams');
      else if (h === '#platform') setActiveId('platform');
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const currentIdx = CAPABILITIES.findIndex((c) => c.id === activeId);
  const current = currentIdx >= 0 ? CAPABILITIES[currentIdx] : CAPABILITIES[0];
  const displayIdx = currentIdx >= 0 ? currentIdx + 1 : 1;

  const handleSelect = (id) => {
    setActiveId(id);
    telemetry.ctaClick(`pillar_${id}`, 'platform_studio');
  };

  return (
    <section
      id="platform"
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-white border-b border-black/[0.08]"
    >
      <span id="capabilities" className="sr-only" />
      <span id="intelligence" className="sr-only" />
      <span id="teams" className="sr-only" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-5xl font-medium text-[#0A0B0A] tracking-[-0.035em] leading-[1.04]">
            Built to replace static brochures and convert under-construction buyers.
          </h2>
        </div>

        {/* Clean Unboxed Horizontal Chapter Strip */}
        <div className="flex items-center gap-6 sm:gap-10 border-b border-black/10 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
          {CAPABILITIES.map((cap, idx) => {
            const isSelected = cap.id === activeId;
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => handleSelect(cap.id)}
                className={`shrink-0 pb-4 pt-2 min-h-[48px] text-left relative transition-colors cursor-pointer flex items-center gap-2.5 ${
                  isSelected ? 'text-[#0A0B0A]' : 'text-neutral-400 hover:text-[#0A0B0A]'
                }`}
              >
                <span
                  className={`text-xs font-mono ${
                    isSelected ? 'text-[#18A844] font-semibold' : 'text-neutral-400'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="text-sm sm:text-base font-medium tracking-tight">
                  {cap.tab}
                </span>
                {isSelected && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0A0B0A]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Clean Asymmetric Visual Left + Open Editorial Specification Right */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center mt-10 sm:mt-14">
          {/* Unboxed Full-Bleed Architectural Visual */}
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] sm:aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F7F8F7]">
              <img
                key={current.id}
                src={current.image}
                alt={current.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs sm:text-sm text-neutral-500 mt-3.5">
              {current.caption}
            </p>
          </div>

          {/* Open Editorial Narrative & Spec List */}
          <div className="lg:col-span-5">
            <div className="text-xs font-mono text-[#18A844] font-semibold mb-3">
              0{displayIdx} / {current.tab}
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium text-[#0A0B0A] tracking-tight leading-tight">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mt-3 mb-8">
              {current.description}
            </p>

            <div className="border-t border-black/10 divide-y divide-black/10">
              {current.points.map((pt) => (
                <div key={pt.title} className="py-4">
                  <div className="text-sm font-medium text-[#0A0B0A]">{pt.title}</div>
                  <div className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                    {pt.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Button
                onClick={() => {
                  telemetry.ctaClick(`Book Demo - ${current.id}`, 'platform_studio');
                  openDemoDialog(`platform_${current.id}`);
                }}
                className="w-full sm:w-auto min-h-[48px] bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] text-sm font-medium px-7 rounded-full cursor-pointer transition-colors"
              >
                Schedule Project Walkthrough
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformStudio;
