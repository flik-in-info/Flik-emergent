import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { contactData } from '../../data/mock';
import { telemetry } from '../../utils/telemetry';

const buildWhatsAppLink = () =>
  `https://wa.me/${contactData.phoneRaw}?text=${encodeURIComponent(contactData.whatsappMessage)}`;

const ContactChannel = ({ href, icon: Icon, label, sublabel, testId, target, onClick, telemetryLoc }) => (
  <a
    href={href}
    data-testid={testId}
    data-telemetry-loc={telemetryLoc}
    onClick={onClick}
    {...(target ? { target, rel: 'noopener noreferrer' } : {})}
    className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-white border border-black/10 hover:border-black transition-colors group min-h-[58px]"
  >
    <span className="w-10 h-10 rounded-lg bg-[#0A0B0A] text-[#22E55A] flex items-center justify-center shrink-0">
      <Icon className="w-4 h-4" />
    </span>
    <span className="flex flex-col min-w-0">
      <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
        {label}
      </span>
      <span className="text-sm font-medium text-[#0A0B0A] truncate">{sublabel}</span>
    </span>
  </a>
);

const ContactIntro = ({ email }) => (
  <div className="lg:col-span-5 flex flex-col justify-between gap-8">
    <div>
      <h2 className="text-2xl sm:text-4xl font-medium text-[#0A0B0A] tracking-[-0.03em] leading-[1.08] mb-4">
        Bring your upcoming tower launch into interactive 3D.
      </h2>
      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
        Share your project timeline, CAD status, or sales gallery schedule. Our founding engineering team replies within one business day.
      </p>
    </div>

    <div className="space-y-3">
      <ContactChannel
        href={`mailto:${email}`}
        icon={Mail}
        label="Email"
        sublabel={email}
        testId="contact-email-link"
        onClick={() => telemetry.contactDirectClick('email', email)}
      />
      <ContactChannel
        href={`tel:+${contactData.phoneRaw}`}
        icon={Phone}
        label="Phone"
        sublabel={contactData.phone}
        testId="contact-phone-link"
        onClick={() => telemetry.contactDirectClick('phone', contactData.phone)}
      />
      <ContactChannel
        href={buildWhatsAppLink()}
        icon={MessageCircle}
        label="WhatsApp"
        sublabel={`Chat directly (${contactData.phone})`}
        testId="contact-whatsapp-link"
        target="_blank"
        telemetryLoc="contact_intro"
        onClick={() => telemetry.whatsAppClick('contact_intro')}
      />

      <div className="pt-3 border-t border-black/10 flex items-center justify-between text-xs font-mono text-neutral-500">
        <span>Mumbai &amp; Pan-India Delivery</span>
        <span>2–4 Weeks Onboarding</span>
      </div>
    </div>
  </div>
);

export default ContactIntro;
