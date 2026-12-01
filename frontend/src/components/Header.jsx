import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { navItems, images } from '../data/mock';
import { useDemoDialog } from '../context/DemoDialogContext';
import { telemetry } from '../utils/telemetry';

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
            : 'bg-white/85 backdrop-blur-sm border-b border-black/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* High-Contrast Flik Brand Mark */}
          <Link to="/" className="flex items-center gap-3 shrink-0 py-1">
            <span className="inline-flex items-center justify-center bg-[#0A0B0A] px-2.5 py-1.5 rounded-lg">
              <img
                src={images.logo}
                alt="Flik Explorer"
                decoding="async"
                className="h-6 sm:h-7 w-auto"
              />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3.5 py-2 text-sm text-neutral-600 hover:text-black font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary Action */}
          <div className="hidden lg:flex items-center">
            <Button
              data-testid="header-request-demo"
              onClick={() => {
                telemetry.ctaClick('Request Demo', 'header');
                openDemoDialog('header');
              }}
              className="bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-[#0A0B0A] font-medium px-5 h-10 rounded-lg transition-colors cursor-pointer"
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
              className="bg-[#22E55A] hover:bg-[#1FD452] text-[#0A0B0A] font-semibold text-xs px-4 h-10 rounded-lg cursor-pointer"
            >
              Request Demo
            </Button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-11 h-11 flex items-center justify-center text-black border border-black/15 rounded-lg bg-white hover:bg-neutral-50 transition-colors cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Tap-outside Backdrop Scrim */}
      {isMobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-black/35 backdrop-blur-[2px] z-40"
        />
      )}

      {/* Opaque Solid White Mobile Drawer */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 z-50 bg-white border-b border-black/15 transition-all duration-200 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] ${
          isMobileMenuOpen
            ? 'max-h-[75dvh] opacity-100 py-4 overflow-y-auto'
            : 'max-h-0 opacity-0 py-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col px-4 gap-1" aria-label="Mobile Navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-neutral-800 hover:text-black hover:bg-neutral-100 transition-colors min-h-[46px] px-3.5 rounded-lg text-base font-medium flex items-center justify-between"
            >
              <span>{item.label}</span>
            </a>
          ))}
          <Button
            data-testid="mobile-request-demo"
            onClick={() => {
              telemetry.ctaClick('Request Demo', 'header_mobile_drawer');
              setIsMobileMenuOpen(false);
              openDemoDialog('header_mobile_drawer');
            }}
            className="bg-[#0A0B0A] hover:bg-[#22E55A] text-white hover:text-black font-semibold mt-3 min-h-[48px] text-base rounded-lg"
          >
            Book a Private Walkthrough
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
