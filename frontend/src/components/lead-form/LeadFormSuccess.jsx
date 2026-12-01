import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/button';

const LeadFormSuccess = ({ onClose }) => (
  <div className="py-6 text-center" data-testid="lead-form-success">
    <div className="mx-auto w-14 h-14 rounded-full bg-[#22E55A]/15 flex items-center justify-center mb-5">
      <CheckCircle2 className="w-7 h-7 text-[#18A844]" />
    </div>
    <h3 className="text-2xl font-display font-medium tracking-tight text-[#0A0B0A] mb-3">Request received.</h3>
    <p className="text-neutral-600 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
      A Flik specialist will reach out within one business day to schedule your personalized walkthrough.
    </p>
    <Button
      data-testid="lead-form-close-success"
      onClick={onClose}
      className="min-h-[44px] px-6 rounded-full bg-[#0A0B0A] text-white hover:bg-neutral-800"
    >
      Close
    </Button>
  </div>
);

export default LeadFormSuccess;
