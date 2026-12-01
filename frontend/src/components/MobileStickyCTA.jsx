import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { MessageSquare } from 'lucide-react';
import { useDemoDialog } from '../context/DemoDialogContext';
import { telemetry } from '../utils/telemetry';
import { contactData } from '../data/mock';

const MobileStickyCTA = () => {
  const { open: openDemoDialog, isOpen } = useDemoDialog();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isOpen || !visible) {
    return null;
  }

  const handleOpenDemo = () => {
    telemetry.ctaClick('Request Demo', 'mobile_sticky_dock');
    openDemoDialog('mobile_sticky_dock');
  };

  const handleWhatsApp = () => {
    telemetry.ctaClick('WhatsApp', 'mobile_sticky_dock');
  };

  return (
    <div
      data-testid="mobile-sticky-action-dock"
      className="lg:hidden fixed bottom-2.5 inset-x-3 z-40 max-w-md mx-auto pointer-events-auto"
      style={{
        paddingBottom: 'max(0px, env(safe-area-inset-bottom))',
      }}
    >
      <div className="bg-white/95 backdrop-blur-xl border border-black/15 rounded-2xl p-2 shadow-[0_12px_35px_rgba(0,0,0,0.14)] flex items-center justify-between gap-2.5">
        <div className="flex flex-col pl-2.5 shrink-0">
          <span className="text-[11px] font-semibold text-[#0A0B0A] leading-tight">
            Flik Explorer
          </span>
          <span className="text-[10px] font-mono text-neutral-500 leading-tight">
            Interactive 3D Tour
          </span>
        </div>

        <div className="flex items-center gap-2 flex-1 justify-end">
          <a
            href={`https://wa.me/${contactData.phoneRaw}?text=${encodeURIComponent(contactData.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsApp}
            aria-label="Chat on WhatsApp"
            className="w-11 h-11 rounded-xl bg-[#F6F7F6] border border-black/12 flex items-center justify-center text-[#0A0B0A] hover:bg-[#22E55A]/20 transition-colors shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          <Button
            data-testid="mobile-sticky-request-demo"
            onClick={handleOpenDemo}
            className="flex-1 max-w-[170px] bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A] font-semibold text-xs h-11 px-3.5 rounded-xl transition-colors"
          >
            Request Demo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MobileStickyCTA;
