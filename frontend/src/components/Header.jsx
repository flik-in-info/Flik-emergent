import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/mock';
import { useDemoDialog } from '../context/DemoDialogContext';
import { telemetry } from '../utils/telemetry';
import FlikLogo from './FlikLogo';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { open: openDemoDialog } = useDemoDialog();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isMobileMenuOpen
          ? 'bg-white border-b border-black/10'
          : isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-black/10'
            : 'bg-white/85 backdrop-blur-sm border-b border-black/[0.05]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-6">
          {/* Bare Flik Wordmark — No Background Container */}
          <Link to="/" className="flex items-center shrink-0 py-1">
            <FlikLogo variant="light" className="h-9 sm:h-10 w-auto shrink-0" />
          </Link>

          {/* Spacious Editorial Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[13px] text-neutral-600 hover:text-[#0A0B0A] font-medium tracking-tight transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action */}
          <div className="hidden lg:flex items-center">
            <Button
              data-testid="header-request-demo"
              onClick={() => {
                telemetry.ctaClick('Request Demo', 'header');
                openDemoDialog('header');
              }}
              className="bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] text-[13px] font-medium px-6 h-10 rounded-full transition-colors cursor-pointer"
            >
              Request Demo
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              data-testid="header-mobile-bar-cta"
              onClick={() => {
                telemetry.ctaClick('Request Demo', 'header_mobile_top_bar');
                setIsMobileMenuOpen(false);
                openDemoDialog('header_mobile_top_bar');
              }}
              className="bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A] font-semibold text-xs px-4 h-10 rounded-full cursor-pointer"
            >
              Request Demo
            </Button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-11 h-11 flex items-center justify-center text-black border border-black/15 rounded-full bg-white hover:bg-neutral-50 transition-colors cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Tap-outside Backdrop Scrim */}
      {isMobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-black/30 backdrop-blur-[2px] z-40"
        />
      )}

      {/* Opaque Solid White Mobile Drawer */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 z-50 bg-white border-b border-black/10 transition-all duration-200 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.12)] ${
          isMobileMenuOpen
            ? 'max-h-[75dvh] opacity-100 py-5 overflow-y-auto'
            : 'max-h-0 opacity-0 py-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col px-5 gap-1" aria-label="Mobile Navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-neutral-800 hover:text-black hover:bg-[#F7F8F7] transition-colors min-h-[48px] px-4 rounded-xl text-base font-medium flex items-center"
            >
              {item.label}
            </a>
          ))}
          <Button
            data-testid="mobile-request-demo"
            onClick={() => {
              telemetry.ctaClick('Request Demo', 'header_mobile_drawer');
              setIsMobileMenuOpen(false);
              openDemoDialog('header_mobile_drawer');
            }}
            className="bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-black font-semibold mt-4 min-h-[48px] text-sm rounded-full"
          >
            Book a Private Walkthrough
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
