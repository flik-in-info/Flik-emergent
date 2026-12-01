import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Loader2, Send } from 'lucide-react';
import { Button } from './ui/button';
import { contactData } from '../data/mock';
import { telemetry } from '../utils/telemetry';
import {
  sanitizeInput,
  validateEmail,
  validatePhone,
  checkLeadSubmissionRate,
  recordLeadSubmission,
  isHoneypotTriggered,
  isSubmissionTooFast,
} from '../utils/security';
import ContactIntro from './contact/ContactIntro';
import ContactFormFields from './contact/ContactFormFields';
import ContactSuccess from './contact/ContactSuccess';

const CONTACT_EMAIL = contactData.email;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = process.env.REACT_APP_WEB3FORMS_KEY || '';
const CONTACT_PHONE_PLACEHOLDER = 'Not provided';

const INTEREST_OPTIONS = [
  'Sample Flat Replacement',
  'Sales Lounge Integration',
  'NRI Remote Walkthroughs',
  'Multi-Project Licensing',
];

const initialState = {
  fullName: '',
  email: '',
  phone: '',
  interest: '',
  message: '',
  botcheck: '',
};

const buildPayload = (form) => {
  const cleanName = sanitizeInput(form.fullName, 100);
  const cleanEmail = sanitizeInput(form.email, 100);
  const cleanPhone = sanitizeInput(form.phone, 30) || CONTACT_PHONE_PLACEHOLDER;
  const cleanInterest = sanitizeInput(form.interest, 100) || 'General enquiry';
  const cleanMessage = sanitizeInput(form.message, 2000);

  return {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `Flik Explorer Enquiry — ${cleanInterest} (${cleanName})`,
    from_name: 'Flik Explorer Website',
    replyto: cleanEmail,
    name: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    interest: cleanInterest,
    message: cleanMessage,
    botcheck: form.botcheck,
  };
};

const ContactSection = () => {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const formMountedAt = useRef(Date.now());

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const onInterestChange = (value) => {
    setForm((f) => ({ ...f, interest: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isHoneypotTriggered(form.botcheck)) {
      setSubmitted(true);
      return;
    }

    if (isSubmissionTooFast(formMountedAt.current, 1200)) {
      setError('Please review your project details before submitting.');
      return;
    }

    const cleanFullName = sanitizeInput(form.fullName, 100);
    const cleanEmail = sanitizeInput(form.email, 100);
    const cleanPhone = sanitizeInput(form.phone, 30);

    if (!cleanFullName || !cleanEmail) {
      setError('Please enter your full name and work email address.');
      return;
    }

    if (!validateEmail(cleanEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    if (cleanPhone && !validatePhone(cleanPhone)) {
      setError('Please enter a valid phone number.');
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setError(`Direct mail form is unavailable right now. Please write directly to ${CONTACT_EMAIL}.`);
      return;
    }

    const rateCheck = checkLeadSubmissionRate();
    if (!rateCheck.allowed) {
      setError(`Too many submissions detected. Please try again in ${Math.ceil(rateCheck.remainingSeconds / 60)} minutes.`);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const payload = buildPayload(form);
      const { data } = await axios.post(WEB3FORMS_ENDPOINT, payload, {
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      });
      if (data?.success) {
        recordLeadSubmission();
        setSubmitted(true);
        telemetry.leadFormSubmitted('contact_section', form);
      } else {
        setError(data?.message || `Unable to deliver message. Please email ${CONTACT_EMAIL}.`);
      }
    } catch (err) {
      const detail = err?.response?.data?.message || err?.message;
      setError(
        detail
          ? `Unable to deliver message: ${detail}`
          : `Unable to deliver message. Please email ${CONTACT_EMAIL}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setForm(initialState);
    setSubmitted(false);
    setError('');
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-[#F6F7F6] border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          <ContactIntro email={CONTACT_EMAIL} />

          <div className="lg:col-span-7 rounded-2xl bg-white border border-black/12 p-6 sm:p-10 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.12)]">
            {submitted ? (
              <ContactSuccess email={CONTACT_EMAIL} onReset={reset} />
            ) : (
              <form onSubmit={handleSubmit} data-testid="contact-form" className="space-y-4">
                <ContactFormFields
                  form={form}
                  update={update}
                  onInterestChange={onInterestChange}
                  interestOptions={INTEREST_OPTIONS}
                />

                {/* Anti-spam honeypot trap */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex="-1"
                  autoComplete="off"
                  value={form.botcheck}
                  onChange={update('botcheck')}
                  className="hidden"
                  aria-hidden="true"
                />

                {error && (
                  <p data-testid="contact-error" className="text-red-600 text-sm font-medium">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-black/10">
                  <p className="text-xs text-neutral-500 max-w-xs">
                    Sent directly to <span className="text-[#0A0B0A] font-medium">{CONTACT_EMAIL}</span>. Replies within one business day.
                  </p>
                  <Button
                    type="submit"
                    data-testid="contact-submit"
                    disabled={submitting}
                    className="w-full sm:w-auto min-h-[48px] bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A] font-semibold px-7 rounded-lg text-sm justify-center cursor-pointer disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 w-4 h-4" />
                        Send Enquiry
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
