import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/button';

const ContactSuccess = ({ email, onReset }) => (
  <div className="text-center py-10" data-testid="contact-success">
    <div className="mx-auto w-14 h-14 rounded-xl bg-[#22E55A]/20 border border-[#22E55A] flex items-center justify-center mb-5">
      <CheckCircle2 className="w-7 h-7 text-[#0A0B0A]" />
    </div>
    <h3 className="text-2xl font-medium text-[#0A0B0A] mb-3">Enquiry received.</h3>
    <p className="text-neutral-600 text-sm max-w-md mx-auto mb-6 leading-relaxed">
      Your message was delivered directly to <span className="text-[#0A0B0A] font-medium">{email}</span>. Our team responds within one business day.
    </p>
    <Button
      data-testid="contact-send-another"
      variant="outline"
      onClick={onReset}
      className="min-h-[44px] border-black/20 text-[#0A0B0A] hover:bg-neutral-100 rounded-lg"
    >
      Send another enquiry
    </Button>
  </div>
);

export default ContactSuccess;
