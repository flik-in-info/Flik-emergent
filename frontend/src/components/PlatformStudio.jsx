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

  const current = CAPABILITIES.find((c) => c.id === activeId) || CAPABILITIES[0];

  const handleSelect = (id) => {
    setActiveId(id);
    telemetry.ctaClick(`pillar_${id}`, 'platform_studio');
  };

  return (
    <section
      id="platform"
      className="scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-white border-b border-black/10"
    >
      <span id="capabilities" className="sr-only" />
      <span id="intelligence" className="sr-only" />
      <span id="teams" className="sr-only" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-4xl font-medium text-[#0A0B0A] tracking-[-0.03em] leading-[1.08] max-w-2xl">
              Built to replace static brochures and convert under-construction buyers.
            </h2>
          </div>

          {/* Mobile Horizontal Capability Selector */}
          <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
            {CAPABILITIES.map((cap, idx) => {
              const isSelected = cap.id === activeId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => handleSelect(cap.id)}
                  className={`shrink-0 min-h-[44px] px-4 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#0A0B0A] text-white border-[#0A0B0A]'
                      : 'bg-[#F6F7F6] text-neutral-700 border-black/12'
                  }`}
                >
                  <span className={`font-mono text-[10px] ${isSelected ? 'text-[#22E55A]' : 'text-neutral-400'}`}>
                    0{idx + 1}
                  </span>
                  <span>{cap.tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Asymmetric Architectural Studio */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Desktop Accordion Index / Mobile Active Detail */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            {/* Mobile single active card (avoids repeating the tab strip above) */}
            <div className="lg:hidden rounded-2xl bg-[#F6F7F6] border border-black/10 p-5 space-y-4">
              <div>
                <h3 className="text-lg font-medium text-[#0A0B0A] tracking-tight">{current.tab}</h3>
                <p className="text-sm text-neutral-700 leading-relaxed mt-2">{current.description}</p>
              </div>
              <ul className="space-y-3 pt-3 border-t border-black/10">
                {current.points.map((pt) => (
                  <li key={pt.title}>
                    <div className="text-xs font-semibold text-[#0A0B0A]">{pt.title}</div>
                    <div className="text-xs text-neutral-600 mt-0.5 leading-snug">{pt.detail}</div>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => {
                  telemetry.ctaClick(`Book Demo - ${current.id}`, 'platform_studio');
                  openDemoDialog(`platform_${current.id}`);
                }}
                className="w-full min-h-[44px] bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] text-xs font-medium px-5 rounded-lg cursor-pointer transition-colors"
              >
                Schedule Project Walkthrough
              </Button>
            </div>

            {/* Desktop Numbered Hairline Accordion */}
            <div className="hidden lg:block border-t border-b border-black/15 divide-y divide-black/10">
              {CAPABILITIES.map((cap, idx) => {
                const isSelected = cap.id === activeId;
                return (
                  <div
                    key={cap.id}
                    className={`transition-colors ${isSelected ? 'bg-[#F6F7F6] px-5 py-5' : 'py-4 px-2 hover:bg-[#F6F7F6]/60'}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelect(cap.id)}
                      className="w-full text-left flex items-center justify-between gap-3 min-h-[36px] cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-xs font-mono ${
                            isSelected ? 'text-[#18A844] font-semibold' : 'text-neutral-400'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-lg font-medium tracking-tight ${
                            isSelected ? 'text-[#0A0B0A]' : 'text-neutral-600'
                          }`}
                        >
                          {cap.tab}
                        </span>
                      </span>
                    </button>

                    {isSelected && (
                      <div className="mt-3 pl-7 space-y-3">
                        <p className="text-sm text-neutral-700 leading-relaxed">{cap.description}</p>
                        <ul className="space-y-2.5 pt-2 border-t border-black/10">
                          {cap.points.map((pt) => (
                            <li key={pt.title}>
                              <div className="text-xs sm:text-sm font-medium text-[#0A0B0A]">
                                {pt.title}
                              </div>
                              <div className="text-xs text-neutral-600 mt-0.5 leading-snug">
                                {pt.detail}
                              </div>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-2">
                          <Button
                            onClick={() => {
                              telemetry.ctaClick(`Book Demo - ${cap.id}`, 'platform_studio');
                              openDemoDialog(`platform_${cap.id}`);
                            }}
                            className="w-auto min-h-[44px] bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] text-xs font-medium px-5 rounded-lg cursor-pointer transition-colors"
                          >
                            Schedule Project Walkthrough
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Uncropped Architectural Preview Container (Top on Phone) */}
          <div className="order-1 lg:order-2 lg:col-span-7 bg-[#F6F7F6] rounded-2xl border border-black/10 p-2.5 sm:p-4">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-neutral-200 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                key={current.id}
                src={current.image}
                alt={current.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-3 px-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-medium text-[#0A0B0A]">{current.title}</h3>
              <span className="text-xs text-neutral-500 sm:text-right">{current.caption}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformStudio;
