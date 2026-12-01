import React from 'react';
import { Mail, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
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
    className="flex items-center justify-between gap-4 py-4 group cursor-pointer transition-colors"
  >
    <span className="flex items-center gap-3.5 min-w-0">
      <span className="w-10 h-10 rounded-full bg-white border border-black/10 group-hover:bg-[#22E55A] group-hover:border-[#22E55A] text-[#0A0B0A] flex items-center justify-center shrink-0 transition-colors">
        <Icon className="w-4 h-4" />
      </span>
      <span className="flex flex-col min-w-0">
        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
          {label}
        </span>
        <span className="text-sm sm:text-base font-medium text-[#0A0B0A] truncate">
          {sublabel}
        </span>
      </span>
    </span>
    <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#0A0B0A] shrink-0 transition-colors" />
  </a>
);

const ContactIntro = ({ email }) => (
  <div className="lg:col-span-5 flex flex-col justify-between gap-10">
    <div>
      <h2 className="text-3xl sm:text-5xl font-medium text-[#0A0B0A] tracking-[-0.035em] leading-[1.04] mb-4">
        Bring your upcoming tower launch into interactive 3D.
      </h2>
      <p className="text-base text-neutral-600 leading-relaxed max-w-md">
        Share your project timeline, CAD status, or sales gallery schedule. Our founding engineering team replies within one business day.
      </p>
    </div>

    <div>
      <div className="border-t border-b border-black/12 divide-y divide-black/10">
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
      </div>

      <div className="pt-4 flex items-center justify-between text-xs font-mono text-neutral-500">
        <span>Mumbai &amp; Pan-India Delivery</span>
        <span>2–4 Weeks Onboarding</span>
      </div>
    </div>
  </div>
);

export default ContactIntro;
