import React, { useState, useMemo } from 'react';
import { Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { useDemoDialog } from '../context/DemoDialogContext';
import { telemetry } from '../utils/telemetry';

const TICKET_TIERS = [
  { id: 'mid', label: '₹1.5 Cr' },
  { id: 'luxury', label: '₹2.5 Cr' },
  { id: 'ultra', label: '₹5 Cr' },
  { id: 'trophy', label: '₹10 Cr+' },
];

const SAMPLE_FLATS_COUNT = [1, 2, 3];

const COMPARISON_ROWS = [
  {
    dimension: 'Upfront Capital Outlay',
    sampleFlat: '₹2–5 crore spent building one temporary room with zero residual value once sold out.',
    flik: 'Deployed at a fraction of sample-flat build cost and reusable through handover customization.',
  },
  {
    dimension: 'Setup Timeline',
    sampleFlat: '3 to 6 months of physical interior fit-out before sales teams can walk buyers inside.',
    flik: 'Ready in 2 to 4 weeks directly from CAD drawings, BIM models, and interior finish schedules.',
  },
  {
    dimension: 'Inventory & View Scope',
    sampleFlat: 'Locked to one fixed ground-level apartment layout and zero true-height view corridors.',
    flik: 'Walk every floor elevation, orientation, sunlight hour, and finish palette side by side.',
  },
  {
    dimension: 'NRI & Outstation Buyers',
    sampleFlat: 'Inaccessible outside India until buyers travel to physically visit the construction site.',
    flik: 'Full interactive experience opens natively on Safari or Chrome worldwide without app installs.',
  },
  {
    dimension: 'Lifecycle Updates',
    sampleFlat: 'Concrete partition walls stay fixed even as launch phases or specifications evolve.',
    flik: 'New towers, updated finishes, and revised amenities sync across site galleries and share links.',
  },
];

const DifferenceSection = () => {
  const { open: openDemoDialog } = useDemoDialog();
  const [focusView, setFocusView] = useState('side-by-side');
  const [units, setUnits] = useState(200);
  const [flatsReplaced, setFlatsReplaced] = useState(1);
  const [ticketId, setTicketId] = useState('luxury');

  const estimate = useMemo(() => {
    return {
      minCapExCr: 2 * flatsReplaced,
      maxCapExCr: 5 * flatsReplaced,
      minMonths: 3 * flatsReplaced,
      maxMonths: 6 * flatsReplaced,
    };
  }, [flatsReplaced]);

  const handleScopeTrack = (nextUnits, nextFlats, nextTicket) => {
    telemetry.ctaClick(`roi_scope_${nextUnits}u_${nextFlats}f_${nextTicket}`, 'difference_estimator');
  };

  return (
    <section
      id="difference"
      className="scroll-mt-20 py-14 sm:py-20 bg-white border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-medium text-[#0A0B0A] tracking-[-0.03em] leading-[1.08] max-w-2xl">
              Physical sample flats vs. Flik Explorer.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-2xl">
              Compare fixed concrete room outlays against an interactive residential platform built around Indian launch cycles.
            </p>
          </div>

          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-xl bg-neutral-100 border border-black/10 gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setFocusView('side-by-side')}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                focusView === 'side-by-side'
                  ? 'bg-white text-[#0A0B0A] font-semibold shadow-sm border border-black/10'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              Side by Side
            </button>
            <button
              type="button"
              onClick={() => setFocusView('flik-only')}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                focusView === 'flik-only'
                  ? 'bg-[#22E55A] text-[#0A0B0A] font-semibold border border-[#0A0B0A]'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              Flik Advantage
            </button>
          </div>
        </div>

        {/* Clean 12-Col Comparison + Estimator Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Editorial Divider Table (Zero Box Clutter) */}
          <div className="lg:col-span-7 border-t border-b border-black/15 divide-y divide-black/10">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.dimension} className="py-4 sm:py-5">
                <div className="text-sm font-medium text-[#0A0B0A] mb-2">{row.dimension}</div>
                <div className={`grid gap-3 ${focusView === 'side-by-side' ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
                  {focusView === 'side-by-side' && (
                    <div className="flex items-start gap-2 text-xs sm:text-sm text-neutral-500 leading-relaxed">
                      <X className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                      <span>{row.sampleFlat}</span>
                    </div>
                  )}
                  <div className="flex items-start gap-2 text-xs sm:text-sm text-[#0A0B0A] leading-relaxed">
                    <Check className="w-4 h-4 text-[#18A844] shrink-0 mt-0.5" />
                    <span>{row.flik}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Grounded Project Scope & Sample-Flat Outlay Comparison */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F6F7F6] border border-black/12 p-5 sm:p-7">
            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-black/10">
              <h3 className="text-base sm:text-lg font-medium text-[#0A0B0A]">
                Sample-Flat Outlay Scope
              </h3>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Project Model
              </span>
            </div>

            {/* Project Units */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="project-units-slider" className="text-xs font-medium text-neutral-700">
                  Total Project Units
                </label>
                <span className="text-sm font-mono font-semibold text-[#0A0B0A]">{units} Units</span>
              </div>
              <div className="py-2 sm:py-1">
                <input
                  id="project-units-slider"
                  type="range"
                  min={50}
                  max={1000}
                  step={25}
                  value={units}
                  onChange={(e) => {
                    const nextUnits = Number(e.target.value);
                    setUnits(nextUnits);
                    handleScopeTrack(nextUnits, flatsReplaced, ticketId);
                  }}
                  className="touch-slider w-full bg-neutral-300"
                />
              </div>
              <div className="flex justify-between text-[11px] font-mono text-neutral-500 mt-1">
                <span>50 Units</span>
                <span>500 Units</span>
                <span>1,000 Units</span>
              </div>
            </div>

            {/* Typical Sample Flats Avoided */}
            <div className="mb-5">
              <div className="text-xs font-medium text-neutral-700 mb-2">
                Physical Sample Flats Replaced
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SAMPLE_FLATS_COUNT.map((count) => {
                  const active = flatsReplaced === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => {
                        setFlatsReplaced(count);
                        handleScopeTrack(units, count, ticketId);
                      }}
                      className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0A0B0A] text-white border-[#0A0B0A] font-semibold'
                          : 'bg-white border-black/12 text-neutral-700 hover:border-black'
                      }`}
                    >
                      {count} {count === 1 ? 'Flat' : 'Flats'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Unit Price Segment */}
            <div className="mb-6">
              <div className="text-xs font-medium text-neutral-700 mb-2">Average Ticket Segment</div>
              <div className="grid grid-cols-2 min-[380px]:grid-cols-4 gap-2">
                {TICKET_TIERS.map((tier) => {
                  const active = tier.id === ticketId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setTicketId(tier.id);
                        handleScopeTrack(units, flatsReplaced, tier.id);
                      }}
                      className={`min-h-[44px] px-2 py-2 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#22E55A] text-[#0A0B0A] border-[#0A0B0A] font-semibold'
                          : 'bg-white border-black/12 text-neutral-700 hover:border-black'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Verified Range Outputs */}
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-white border border-black/10">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                  Physical CapEx Avoided
                </span>
                <span className="text-xl font-medium font-mono text-[#0A0B0A] mt-1 block">
                  ₹{estimate.minCapExCr}–{estimate.maxCapExCr} Cr
                </span>
                <span className="text-[11px] text-neutral-500 block mt-0.5">
                  vs. sample-flat concrete spend
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-black/10">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                  Launch Readiness
                </span>
                <span className="text-xl font-medium font-mono text-[#0A0B0A] mt-1 block whitespace-nowrap">
                  2–4 weeks
                </span>
                <span className="text-[11px] text-neutral-500 block mt-0.5">
                  vs. {estimate.minMonths}–{estimate.maxMonths} months concrete build
                </span>
              </div>
            </div>

            <Button
              onClick={() => {
                telemetry.ctaClick('Request Custom Project Proposal', 'difference_roi');
                openDemoDialog('roi_simulator');
              }}
              className="w-full min-h-[48px] bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A] font-semibold text-sm rounded-lg cursor-pointer transition-colors"
            >
              Request Custom Project Proposal
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferenceSection;
