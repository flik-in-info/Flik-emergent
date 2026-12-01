import React from 'react';
import { Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { useDemoDialog } from '../context/DemoDialogContext';
import { telemetry } from '../utils/telemetry';

const COMPARISON_ROWS = [
  {
    index: '01',
    dimension: 'Upfront Capital Outlay',
    sampleFlat: '₹2–5 crore spent building one temporary room with zero residual value once sold out.',
    flik: 'Deployed at a fraction of sample-flat build cost and reusable through handover customization.',
  },
  {
    index: '02',
    dimension: 'Setup Timeline',
    sampleFlat: '3 to 6 months of physical interior fit-out before sales teams can walk buyers inside.',
    flik: 'Ready in 2 to 4 weeks directly from CAD drawings, BIM models, and interior finish schedules.',
  },
  {
    index: '03',
    dimension: 'Inventory & View Scope',
    sampleFlat: 'Locked to one fixed ground-level apartment layout and zero true-height view corridors.',
    flik: 'Walk every floor elevation, orientation, sunlight hour, and finish palette side by side.',
  },
  {
    index: '04',
    dimension: 'NRI & Outstation Buyers',
    sampleFlat: 'Inaccessible outside India until buyers travel to physically visit the construction site.',
    flik: 'Full interactive experience opens natively on Safari or Chrome worldwide without app installs.',
  },
  {
    index: '05',
    dimension: 'Lifecycle Updates',
    sampleFlat: 'Concrete partition walls stay fixed even as launch phases or specifications evolve.',
    flik: 'New towers, updated finishes, and revised amenities sync across site galleries and share links.',
  },
];

const DifferenceSection = () => {
  const { open: openDemoDialog } = useDemoDialog();

  return (
    <section
      id="difference"
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-white border-b border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <h2 className="text-3xl sm:text-5xl font-medium text-[#0A0B0A] tracking-[-0.035em] leading-[1.04] max-w-2xl">
              Physical sample flats vs. Flik Explorer.
            </h2>
            <p className="text-base text-neutral-600 mt-3 max-w-2xl">
              Replace fixed concrete rooms with interactive spatial exploration engineered for Indian residential sales cycles.
            </p>
          </div>

          <Button
            onClick={() => {
              telemetry.ctaClick('Schedule Project Walkthrough', 'difference_header');
              openDemoDialog('difference_comparison');
            }}
            className="w-full sm:w-auto min-h-[48px] bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] font-medium px-7 rounded-full text-sm transition-colors cursor-pointer shrink-0"
          >
            Schedule Project Walkthrough
          </Button>
        </div>

        {/* Desktop Unboxed Light Architectural Comparison Table */}
        <div className="hidden md:block border-t border-b border-black/15">
          <div className="grid grid-cols-12 border-b border-black/12 text-xs font-mono uppercase tracking-[0.12em]">
            <div className="col-span-3 px-4 py-4 text-neutral-400">Dimension</div>
            <div className="col-span-4 px-6 py-4 text-neutral-500">
              Physical Sample Flat
            </div>
            <div className="col-span-5 px-6 py-4 bg-[#F2FCF5] border-t-2 border-[#22E55A] text-[#148F37] font-semibold">
              Flik Explorer
            </div>
          </div>

          <div className="divide-y divide-black/10">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.dimension} className="grid grid-cols-12 items-stretch">
                <div className="col-span-3 px-4 py-6 flex items-start gap-3">
                  <span className="text-xs font-mono text-neutral-400 mt-0.5">{row.index}</span>
                  <span className="text-sm sm:text-base font-medium text-[#0A0B0A]">{row.dimension}</span>
                </div>

                <div className="col-span-4 px-6 py-6 flex items-start gap-3">
                  <X className="w-4 h-4 text-neutral-400 shrink-0 mt-1" />
                  <p className="text-sm text-neutral-500 leading-relaxed">{row.sampleFlat}</p>
                </div>

                <div className="col-span-5 px-6 py-6 bg-[#F2FCF5]/65 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#22E55A]/25 text-[#148F37] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm sm:text-base text-[#0A0B0A] leading-relaxed font-medium">
                    {row.flik}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Unboxed Comparison Stack */}
        <div className="border-t border-b border-black/15 divide-y divide-black/10 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.dimension} className="py-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-base font-medium text-[#0A0B0A]">{row.dimension}</span>
                <span className="text-xs font-mono text-neutral-400">{row.index}</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-neutral-500 leading-relaxed">
                <X className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-0.5">
                    Physical Sample Flat
                  </span>
                  {row.sampleFlat}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F2FCF5] flex items-start gap-2.5 text-xs text-[#0A0B0A] font-medium leading-relaxed">
                <span className="w-4 h-4 rounded-full bg-[#22E55A]/30 text-[#148F37] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </span>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#148F37] block mb-0.5">
                    Flik Explorer
                  </span>
                  {row.flik}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferenceSection;
