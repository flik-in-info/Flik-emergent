import React, { useState } from 'react';
import { Maximize2, Compass, Boxes, Sun, Moon, RotateCw } from 'lucide-react';
import ExperienceModal from './ExperienceModal';
import Panorama360Canvas from './three/Panorama360Canvas';
import { telemetry } from '../utils/telemetry';

const EXPERIENCES = [
  {
    id: 'pano-360',
    title: '360° Residence',
    subtitle: 'Interactive 360° Sphere',
    description:
      'Drag to orbit 360° inside a double-height coastal apartment in Mumbai and scrub smoothly from 09:30 AM morning sunbeams to 18:45 PM blue-hour twilight.',
    icon: Compass,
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
  const [selectedId, setSelectedId] = useState('pano-360');
  const [duskBlend, setDuskBlend] = useState(0.15);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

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
                  className={`flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-5 py-2 rounded-full text-[11.5px] sm:text-xs font-medium transition-colors cursor-pointer ${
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

        {/* Clean Minimal WebGL Browser Viewport */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-black/10 overflow-hidden shadow-[0_24px_70px_-36px_rgba(0,0,0,0.16)]">
          <div className="px-4 sm:px-6 py-3.5 border-b border-black/10 bg-white flex items-center justify-between gap-3">
            <div className="min-w-0 flex items-center gap-3">
              <div className="min-w-0 flex items-center gap-2 text-xs font-mono text-[#0A0B0A]">
                <Compass className="w-3.5 h-3.5 text-[#18A844] shrink-0" />
                <span className="truncate">{activeExp.subtitle}</span>
              </div>
              <span className="hidden sm:inline-block text-[11px] font-mono text-neutral-400 border-l border-black/10 pl-3">
                explorer.flik.in
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {selectedId === 'pano-360' && (
                <button
                  type="button"
                  onClick={() => setAutoOrbit((prev) => !prev)}
                  className={`hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    autoOrbit
                      ? 'bg-[#F2FCF5] border-[#22E55A] text-[#148F37]'
                      : 'bg-white border-black/15 text-neutral-600 hover:text-black'
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{autoOrbit ? 'Auto Orbit' : 'Manual Orbit'}</span>
                </button>
              )}

              <button
                type="button"
                data-testid={`experience-fullscreen-${activeExp.id}`}
                onClick={() => {
                  telemetry.experienceInteract(activeExp.id, 'fullscreen');
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-full bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] text-xs font-medium transition-colors cursor-pointer shrink-0"
                aria-label={`Open ${activeExp.title} fullscreen`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Fullscreen</span>
              </button>
            </div>
          </div>

          {/* Interactive 3D Viewport */}
          <div className="relative w-full h-[360px] sm:h-[520px] lg:h-[600px] bg-neutral-100">
            {selectedId === 'pano-360' ? (
              <>
                <Panorama360Canvas duskBlend={duskBlend} autoOrbit={autoOrbit} />
                <div className="hidden sm:flex absolute bottom-4 right-5 px-3 py-1.5 rounded-full bg-white/90 text-[#0A0B0A] text-[11px] font-mono pointer-events-none z-20">
                  Drag to look 360° — Scroll to zoom
                </div>
              </>
            ) : (
              <iframe
                key="modular-iframe"
                data-testid="experience-iframe-modular-explorer"
                src={EXPERIENCES[1].src}
                title={EXPERIENCES[1].title}
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-downloads"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 relative z-10"
                allowFullScreen
                allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
              />
            )}
          </div>

          {/* Flush Morning-to-Dusk Real-Time Shader Scrubber Bar */}
          {selectedId === 'pano-360' && (
            <div className="px-4 sm:px-6 py-4 border-t border-black/10 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDuskBlend(0)}
                  className={`min-h-[38px] px-3.5 rounded-full text-xs font-mono flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    duskBlend < 0.3
                      ? 'bg-[#0A0B0A] text-white border-[#0A0B0A]'
                      : 'bg-white text-neutral-600 border-black/15 hover:border-black'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 text-[#22E55A]" />
                  <span>09:30 Morning</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDuskBlend(1)}
                  className={`min-h-[38px] px-3.5 rounded-full text-xs font-mono flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    duskBlend > 0.7
                      ? 'bg-[#0A0B0A] text-white border-[#0A0B0A]'
                      : 'bg-white text-neutral-600 border-black/15 hover:border-black'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5 text-[#22E55A]" />
                  <span>18:45 Blue Hour</span>
                </button>
              </div>

              <div className="flex items-center gap-3 flex-1 max-w-md">
                <span className="text-[11px] font-mono text-neutral-500 whitespace-nowrap">
                  Solar Time
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={duskBlend}
                  aria-label="Blend daylight to twilight lighting"
                  onChange={(e) => setDuskBlend(parseFloat(e.target.value))}
                  className="touch-slider w-full accent-[#22E55A] cursor-pointer"
                />
                <span className="text-xs font-mono text-[#0A0B0A] font-medium w-16 text-right">
                  {Math.round(9.5 + duskBlend * 9.25)}:00
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <ExperienceModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title={activeExp.title}
        subtitle={activeExp.subtitle}
        mode={selectedId}
        src={activeExp.src}
        duskBlend={duskBlend}
        onDuskChange={setDuskBlend}
      />
    </section>
  );
};

export default ExperienceSection;
