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
    <section id="hero" className="bg-white pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Architectural Opening */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[4rem] font-medium text-[#0A0B0A] tracking-[-0.038em] leading-[1.02]">
              {heroData.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-5">
              {heroData.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                data-testid="hero-primary-cta"
                onClick={() => {
                  telemetry.ctaClick(heroData.primaryCta, 'hero_primary');
                  openDemoDialog('hero');
                }}
                className="w-full sm:w-auto min-h-[48px] bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A] font-semibold px-6 rounded-lg text-sm transition-colors cursor-pointer"
              >
                {heroData.primaryCta}
              </Button>
              <a
                href="#experience"
                data-testid="hero-secondary-cta"
                onClick={() => telemetry.ctaClick(heroData.secondaryCta, 'hero_secondary')}
                className="w-full sm:w-auto min-h-[48px] px-6 rounded-lg border border-black/20 hover:border-black bg-white text-[#0A0B0A] font-medium text-sm inline-flex items-center justify-center transition-colors"
              >
                {heroData.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Interactive Floor & Daylight Gallery */}
        <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#0A0B0A] shadow-[0_24px_65px_-28px_rgba(0,0,0,0.22)]">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:h-[500px] w-full overflow-hidden">
            <img
              key={activeScene.src}
              src={activeScene.src}
              alt={`${activeScene.label} - ${activeScene.altitude}`}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />

            {/* Clean Architectural Elevation Overlay */}
            <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex flex-wrap items-center gap-2 pointer-events-none">
              <span className="px-3 py-1.5 rounded-md bg-white text-[#0A0B0A] text-[11px] font-mono font-medium">
                {activeScene.altitude}
              </span>
              <span className="px-3 py-1.5 rounded-md bg-black/75 text-white text-[11px] font-mono backdrop-blur-sm">
                {activeScene.timing}
              </span>
            </div>

            <div className="hidden sm:block absolute bottom-4 left-5 right-5 pointer-events-none">
              <p className="text-white/90 text-sm max-w-2xl">{activeScene.caption}</p>
            </div>
          </div>

          {/* Indexed Elevation Switcher Strip */}
          <div className="bg-white border-t border-black/10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-black/10">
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
                  className={`text-left px-4 py-3.5 min-h-[58px] transition-colors cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#0A0B0A] text-white'
                      : 'bg-white hover:bg-neutral-50 text-[#0A0B0A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="text-xs sm:text-sm font-medium">{scene.label}</span>
                    <span
                      className={`text-[10px] font-mono ${
                        isSelected ? 'text-[#22E55A]' : 'text-neutral-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-mono mt-1 ${
                      isSelected ? 'text-[#22E55A]' : 'text-neutral-500'
                    }`}
                  >
                    {scene.altitude}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Verified Facts Strip (No Card Boxes / No Fabricated Metrics) */}
        <div className="mt-8 sm:mt-10 pt-7 border-t border-black/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {heroData.proofStrip.map((item) => (
            <div key={item.value}>
              <div className="text-xl sm:text-2xl font-medium text-[#0A0B0A] tracking-tight font-display">
                {item.value}
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-snug">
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
