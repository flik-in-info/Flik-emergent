import React, { useState } from 'react';
import { Maximize2, Compass, Boxes, Loader2 } from 'lucide-react';
import ExperienceModal from './ExperienceModal';
import { telemetry } from '../utils/telemetry';

const EXPERIENCES = [
  {
    id: 'virtual-walkthrough',
    title: 'Virtual Walkthrough',
    subtitle: 'Interactive 3D Tour',
    description:
      'Step inside a furnished residence directly in your browser. Inspect materials, lighting, and views with zero software downloads.',
    icon: Compass,
    src:
      process.env.REACT_APP_VIRTUAL_WALKTHROUGH_URL ||
      'https://www.coohom.com/pub/tool/panorama/aiwalking?obsPlanId=3FO3GVEJE5YC&locale=en_US&utm_source=smart720_share&utm_medium=linkcopy&utm_content=3FO3GVEJE5YC',
  },
  {
    id: 'modular-explorer',
    title: 'Modular Explorer',
    subtitle: '3D Volume Inspection',
    description:
      'Rotate, orbit, and review architectural massing and apartment volumes interactively from any perspective.',
    icon: Boxes,
    src:
      process.env.REACT_APP_MODULAR_EXPLORER_URL ||
      'https://www.coohom.com/pub/modelo/viewer/preview/3FO3GVEJE5YC',
  },
];

const ExperienceSection = () => {
  const [selectedId, setSelectedId] = useState('virtual-walkthrough');
  const [modalExp, setModalExp] = useState(null);
  const [loadedMap, setLoadedMap] = useState({});

  const activeExp = EXPERIENCES.find((e) => e.id === selectedId) || EXPERIENCES[0];

  const handleSelectMode = (exp) => {
    setSelectedId(exp.id);
    telemetry.experienceInteract(exp.id, 'switch_theater');
  };

  return (
    <section
      id="experience"
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-[#F7F8F7] border-b border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-medium text-[#0A0B0A] tracking-[-0.035em] leading-[1.04]">
              Step inside the residence in your browser.
            </h2>
            <p className="text-base text-neutral-600 mt-3 max-w-2xl">
              {activeExp.description}
            </p>
          </div>

          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-full bg-white border border-black/10 gap-1 shrink-0">
            {EXPERIENCES.map((exp) => {
              const Icon = exp.icon;
              const active = exp.id === selectedId;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelectMode(exp)}
                  data-testid={`experience-card-${exp.id}`}
                  className={`flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0A0B0A] text-white font-semibold'
                      : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#22E55A]' : ''}`} />
                  <span className="truncate">{exp.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Minimal Browser Stream Stage */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-black/10 overflow-hidden shadow-[0_24px_70px_-36px_rgba(0,0,0,0.16)]">
          <div className="px-5 sm:px-6 py-3.5 border-b border-black/10 bg-white flex items-center justify-between gap-3">
            <div className="min-w-0 flex items-center gap-3">
              <div className="min-w-0 flex items-center gap-2 text-xs font-mono text-[#0A0B0A]">
                <Compass className="w-3.5 h-3.5 text-[#18A844] shrink-0" />
                <span className="truncate">{activeExp.subtitle}</span>
              </div>
              <span className="hidden sm:inline-block text-[11px] font-mono text-neutral-400 border-l border-black/10 pl-3">
                explorer.flik.in
              </span>
            </div>
            <button
              type="button"
              data-testid={`experience-fullscreen-${activeExp.id}`}
              onClick={() => {
                telemetry.experienceInteract(activeExp.id, 'fullscreen');
                setModalExp(activeExp);
              }}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] text-xs font-medium transition-colors cursor-pointer shrink-0"
              aria-label={`Open ${activeExp.title} fullscreen`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Fullscreen</span>
            </button>
          </div>

          <div className="relative w-full h-[360px] sm:h-[520px] lg:h-[600px] bg-neutral-900">
            {!loadedMap[activeExp.id] && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-neutral-200 text-xs pointer-events-none z-10">
                <Loader2 className="w-5 h-5 animate-spin text-[#22E55A]" />
                <span className="font-mono">Loading {activeExp.title}</span>
              </div>
            )}

            <iframe
              key={activeExp.id}
              data-testid={`experience-iframe-${activeExp.id}`}
              src={activeExp.src}
              title={activeExp.title}
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-downloads"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 relative z-10"
              allowFullScreen
              allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
              onLoad={() => setLoadedMap((prev) => ({ ...prev, [activeExp.id]: true }))}
            />
          </div>
        </div>
      </div>

      <ExperienceModal
        open={!!modalExp}
        onOpenChange={(isOpen) => {
          if (!isOpen) setModalExp(null);
        }}
        title={modalExp?.title}
        subtitle={modalExp?.subtitle}
        src={modalExp?.src}
      />
    </section>
  );
};

export default ExperienceSection;
