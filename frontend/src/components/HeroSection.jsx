import React, { useState } from 'react';
import { Button } from './ui/button';
import { heroData } from '../data/mock';
import { useDemoDialog } from '../context/DemoDialogContext';
import { telemetry } from '../utils/telemetry';

const HeroSection = () => {
  const { open: openDemoDialog } = useDemoDialog();
  const [selectedSceneId, setSelectedSceneId] = useState(heroData.scenes[1].id);

  const activeScene =
    heroData.scenes.find((s) => s.id === selectedSceneId) || heroData.scenes[0];

  return (
    <section
      id="hero"
      className="bg-white pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 lg:pb-28 border-b border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Monumental Editorial Display Headline */}
        <h1 className="text-[2.4rem] sm:text-6xl lg:text-[4.55rem] font-medium text-[#0A0B0A] tracking-[-0.045em] leading-[0.98] max-w-4xl">
          {heroData.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        {/* Subheadline & Tactile Pill Actions */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end mt-7 sm:mt-10">
          <div className="lg:col-span-7">
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
              {heroData.subheadline}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            <Button
              data-testid="hero-primary-cta"
              onClick={() => {
                telemetry.ctaClick(heroData.primaryCta, 'hero_primary');
                openDemoDialog('hero');
              }}
              className="w-full sm:w-auto min-h-[48px] bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A] font-semibold px-7 rounded-full text-sm transition-colors cursor-pointer"
            >
              {heroData.primaryCta}
            </Button>
            <a
              href="#experience"
              data-testid="hero-secondary-cta"
              onClick={() => telemetry.ctaClick(heroData.secondaryCta, 'hero_secondary')}
              className="w-full sm:w-auto min-h-[48px] px-7 rounded-full border border-black/20 hover:border-[#0A0B0A] bg-white text-[#0A0B0A] font-medium text-sm inline-flex items-center justify-center transition-colors"
            >
              {heroData.secondaryCta}
            </a>
          </div>
        </div>

        {/* Clean Unboxed Full-Bleed Architectural Gallery */}
        <div className="mt-10 sm:mt-14">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:h-[580px] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-100">
            <img
              key={activeScene.src}
              src={activeScene.src}
              alt={`${activeScene.label} - ${activeScene.altitude}`}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

            {/* Subtle Elevation Metadata */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2 pointer-events-none">
              <span className="px-3.5 py-1.5 rounded-full bg-white text-[#0A0B0A] text-[11px] font-mono font-medium">
                {activeScene.altitude}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/65 text-white text-[11px] font-mono backdrop-blur-sm">
                {activeScene.timing}
              </span>
            </div>

            <div className="hidden sm:block absolute bottom-6 left-6 right-6 pointer-events-none">
              <p className="text-white/95 text-sm sm:text-base max-w-2xl">{activeScene.caption}</p>
            </div>
          </div>

          {/* Open Borderless 4-Angle Hairline Selector */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {heroData.scenes.map((scene, idx) => {
              const isSelected = scene.id === selectedSceneId;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => {
                    setSelectedSceneId(scene.id);
                    telemetry.ctaClick(`hero_scene_${scene.id}`, 'hero_gallery');
                  }}
                  className="text-left group cursor-pointer pt-3.5 relative transition-opacity"
                >
                  <span
                    className={`absolute top-0 left-0 right-0 h-[2px] transition-colors ${
                      isSelected ? 'bg-[#0A0B0A]' : 'bg-black/10 group-hover:bg-black/35'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-medium transition-colors ${
                        isSelected ? 'text-[#0A0B0A]' : 'text-neutral-500 group-hover:text-black'
                      }`}
                    >
                      {scene.label}
                    </span>
                    <span
                      className={`text-[11px] font-mono ${
                        isSelected ? 'text-[#18A844] font-semibold' : 'text-neutral-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-mono mt-1 block ${
                      isSelected ? 'text-neutral-700' : 'text-neutral-400'
                    }`}
                  >
                    {scene.altitude}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Architectural Proof Row */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-black/10 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {heroData.proofStrip.map((item) => (
            <div key={item.value}>
              <div className="text-2xl sm:text-3xl font-medium text-[#0A0B0A] tracking-tight font-display">
                {item.value}
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-snug max-w-[230px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
