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
      className="scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-white border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-4xl font-medium text-[#0A0B0A] tracking-[-0.03em] leading-[1.08] max-w-2xl">
              Physical sample flats vs. Flik Explorer.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-2xl">
              Replace fixed concrete rooms with interactive spatial exploration engineered for Indian residential sales cycles.
            </p>
          </div>

          <Button
            onClick={() => {
              telemetry.ctaClick('Request Technical Comparison Brief', 'difference_header');
              openDemoDialog('difference_comparison');
            }}
            className="w-full sm:w-auto min-h-[46px] bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] font-medium px-6 rounded-lg text-sm transition-colors cursor-pointer shrink-0"
          >
            Schedule Project Walkthrough
          </Button>
        </div>

        {/* Desktop Executive 3-Column Comparison Matrix */}
        <div className="hidden md:block rounded-2xl border border-black/12 overflow-hidden bg-white">
          <div className="grid grid-cols-12 bg-[#F6F7F6] border-b border-black/12 text-xs font-mono uppercase tracking-[0.12em]">
            <div className="col-span-3 px-6 py-4 text-neutral-500">Dimension</div>
            <div className="col-span-4 px-6 py-4 border-l border-black/10 text-neutral-600">
              Physical Sample Flat
            </div>
            <div className="col-span-5 px-6 py-4 border-l border-black/10 bg-[#0A0B0A] text-[#22E55A] font-semibold">
              Flik Explorer
            </div>
          </div>

          <div className="divide-y divide-black/10">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.dimension} className="grid grid-cols-12 items-stretch">
                <div className="col-span-3 px-6 py-5 flex items-start gap-3">
                  <span className="text-[11px] font-mono text-neutral-400 mt-0.5">{row.index}</span>
                  <span className="text-sm font-medium text-[#0A0B0A]">{row.dimension}</span>
                </div>

                <div className="col-span-4 px-6 py-5 border-l border-black/10 flex items-start gap-2.5">
                  <X className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-neutral-600 leading-relaxed">{row.sampleFlat}</p>
                </div>

                <div className="col-span-5 px-6 py-5 border-l border-black/10 bg-[#F6F7F6]/65 flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-[#22E55A]/20 text-[#18A844] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm text-[#0A0B0A] leading-relaxed font-medium">{row.flik}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Stacked Comparison Cards */}
        <div className="grid gap-3.5 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.dimension} className="rounded-xl border border-black/12 bg-white overflow-hidden">
              <div className="px-4 py-3 bg-[#F6F7F6] border-b border-black/10 flex items-center justify-between">
                <span className="text-sm font-medium text-[#0A0B0A]">{row.dimension}</span>
                <span className="text-[11px] font-mono text-neutral-400">{row.index}</span>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-neutral-600 leading-relaxed">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-0.5">
                      Physical Sample Flat
                    </span>
                    {row.sampleFlat}
                  </div>
                </div>
                <div className="pt-3 border-t border-black/10 flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded bg-[#22E55A]/20 text-[#18A844] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <div className="text-xs text-[#0A0B0A] font-medium leading-relaxed">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#18A844] block mb-0.5">
                      Flik Explorer
                    </span>
                    {row.flik}
                  </div>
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
