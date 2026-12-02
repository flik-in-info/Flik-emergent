import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Layers, Sun } from 'lucide-react';
import { useDemoDialog } from '../context/DemoDialogContext';
import { telemetry } from '../utils/telemetry';
import FloorStackCanvas from './three/FloorStackCanvas';
import MaterialLabCanvas from './three/MaterialLabCanvas';
import DepthParallaxCanvas from './three/DepthParallaxCanvas';

const CAPABILITIES = [
  {
    id: 'platform',
    tab: 'Floor & Elevation Views',
    title: 'Walk every floor before structure completes',
    description:
      'Replace one ground-floor sample flat with an exploded spatial stack across tower levels, apartment cutaways, and true-altitude balconies.',
    caption: 'Drag to orbit the 4-tier 4BHK architectural stack or expand individual floors live',
    points: [
      {
        title: 'Every floor altitude live',
        detail: 'Switch cleanly between Floor 08, Mid-Rise Floor 18, Floor 28, and Penthouse tiers.',
      },
      {
        title: 'Surrounding skyline geometry',
        detail: 'Accurate surrounding blocks and ocean sightlines from each private deck.',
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
      'Rotate our physically lit architectural material corner and test Statuario marble, Burma teak slats, and travertine under shifting directional sunlight.',
    caption: 'Real Three.js PBR normal maps & directional solar cast shadows across interior finishes',
    points: [
      {
        title: 'Material finish library',
        detail: 'Swap Italian Statuario marble, smoked fluted Burma teak, and honed silver travertine live.',
      },
      {
        title: 'Morning to dusk sunlight',
        detail: 'Sweep directional sun elevation across stone veins and wood flutes in 3D space.',
      },
      {
        title: 'Consistent photoreal craft',
        detail: 'Derived normal and micro-surface response directly from specification plates.',
      },
    ],
  },
  {
    id: 'intelligence',
    tab: 'Sky Deck & Urban Context',
    title: 'Show exact plot orientation and arterial access',
    description:
      'Help outstation families and NRI decision-makers inspect amenity deck sightlines, Worli Sea Link bridges, and directional facing immediately.',
    caption: 'Volumetric depth parallax across lifestyle podium decks and Arabian Sea skyline',
    points: [
      {
        title: 'East / West directional clarity',
        detail: 'Verify sunset azimuth, cross-ventilation corridors, and bay elevation sightlines.',
      },
      {
        title: 'Faster stakeholder alignment',
        detail: 'Turn exploratory construction visits into confident remote and gallery approvals.',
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
    title: 'One platform at your experience center and overseas',
    description:
      'Advisors run guided tours across curved MicroLED sales lounge walls while overseas buyers explore the exact same spatial unit remotely.',
    caption: 'Multi-screen curved sales lounge deployment paired with zero-download NRI browser links',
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

const FLOOR_OPTIONS = ['Floor 08', 'Floor 18', 'Floor 28', 'Penthouse 42'];

const MATERIAL_SWATCHES = [
  { id: 'marble', label: 'Statuario Marble', dot: '#E5E7EB' },
  { id: 'teak', label: 'Fluted Burma Teak', dot: '#8B4513' },
  { id: 'travertine', label: 'Honed Travertine', dot: '#D1C7B7' },
];

const PlatformStudio = () => {
  const { open: openDemoDialog } = useDemoDialog();
  const [activeId, setActiveId] = useState('platform');
  const [floorsExploded, setFloorsExploded] = useState(true);
  const [selectedFloorIdx, setSelectedFloorIdx] = useState(2);
  const [activeMaterial, setActiveMaterial] = useState('marble');
  const [sunAngle, setSunAngle] = useState(0.32);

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

        {/* Split Asymmetric Interactive 3D Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center mt-10 sm:mt-14">
          {/* Interactive Three.js Visual Stage */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] sm:aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F7F8F7] border border-black/10">
              {current.id === 'platform' && (
                <FloorStackCanvas
                  exploded={floorsExploded}
                  activeFloor={selectedFloorIdx}
                />
              )}
              {current.id === 'visualization' && (
                <MaterialLabCanvas
                  materialId={activeMaterial}
                  sunAngle={sunAngle}
                />
              )}
              {current.id === 'intelligence' && (
                <DepthParallaxCanvas
                  src="/3d/sky-deck.jpg"
                  depthSrc="/3d/sky-deck-depth.jpg"
                  alt="Infinity sky deck overlooking Mumbai coastline"
                  strength={0.026}
                />
              )}
              {current.id === 'teams' && (
                <DepthParallaxCanvas
                  src="/3d/sales-gallery.jpg"
                  depthSrc="/3d/sales-gallery-depth.jpg"
                  alt="Flik flagship sales lounge curved MicroLED installation"
                  strength={0.025}
                />
              )}
            </div>

            {/* Interactive Controls Bar Specific to Active 3D Module */}
            {current.id === 'platform' && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {FLOOR_OPTIONS.map((flLabel, i) => (
                    <button
                      key={flLabel}
                      type="button"
                      onClick={() => setSelectedFloorIdx(i)}
                      className={`min-h-[38px] px-3 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                        selectedFloorIdx === i
                          ? 'bg-[#0A0B0A] text-white border-[#0A0B0A]'
                          : 'bg-white text-neutral-600 border-black/15 hover:border-black'
                      }`}
                    >
                      {flLabel}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setFloorsExploded((prev) => !prev)}
                  className="min-h-[38px] px-4 rounded-full text-xs font-mono bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{floorsExploded ? 'Compact Stack' : 'Explode 4 Floors'}</span>
                </button>
              </div>
            )}

            {current.id === 'visualization' && (
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {MATERIAL_SWATCHES.map((sw) => (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setActiveMaterial(sw.id)}
                      className={`min-h-[38px] px-3.5 rounded-full text-xs font-medium border inline-flex items-center gap-2 transition-colors cursor-pointer ${
                        activeMaterial === sw.id
                          ? 'bg-[#0A0B0A] text-white border-[#0A0B0A]'
                          : 'bg-white text-neutral-700 border-black/15 hover:border-black'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/20"
                        style={{ backgroundColor: sw.dot }}
                      />
                      <span>{sw.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 min-w-[190px]">
                  <Sun className="w-4 h-4 text-[#18A844] shrink-0" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={sunAngle}
                    aria-label="Sweep sunlight angle"
                    onChange={(e) => setSunAngle(parseFloat(e.target.value))}
                    className="touch-slider w-full accent-[#22E55A] cursor-pointer"
                  />
                </div>
              </div>
            )}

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
