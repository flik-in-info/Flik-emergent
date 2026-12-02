import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import Panorama360Canvas from './three/Panorama360Canvas';

const ExperienceModal = ({
  open,
  onOpenChange,
  title,
  subtitle,
  mode = 'pano-360',
  src,
  duskBlend = 0.15,
  onDuskChange,
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent
      data-testid="experience-modal"
      className="!max-w-none w-screen h-[100dvh] sm:rounded-none p-0 gap-0 border-0 bg-white left-0 top-0 translate-x-0 translate-y-0 flex flex-col"
    >
      <DialogTitle className="sr-only">{title}</DialogTitle>
      <DialogDescription className="sr-only">{subtitle}</DialogDescription>

      {/* Light Studio Chrome Top Bar */}
      <div className="shrink-0 flex items-center justify-between px-4 py-3 sm:px-6 bg-white border-b border-black/10 pr-14 gap-4">
        <div>
          <p className="text-neutral-500 text-[10px] sm:text-xs font-mono uppercase tracking-wider">
            {subtitle}
          </p>
          <h2 className="text-[#0A0B0A] text-sm sm:text-lg font-medium">{title}</h2>
        </div>

        {mode === 'pano-360' && onDuskChange && (
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onDuskChange(0)}
              className="min-h-[36px] px-3 rounded-full text-xs font-mono border border-black/15 hover:border-black inline-flex items-center gap-1.5"
            >
              <Sun className="w-3.5 h-3.5 text-[#18A844]" />
              <span>09:30 AM</span>
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={duskBlend}
              aria-label="Fullscreen Solar Time"
              onChange={(e) => onDuskChange(parseFloat(e.target.value))}
              className="touch-slider w-36 accent-[#22E55A]"
            />
            <button
              type="button"
              onClick={() => onDuskChange(1)}
              className="min-h-[36px] px-3 rounded-full text-xs font-mono border border-black/15 hover:border-black inline-flex items-center gap-1.5"
            >
              <Moon className="w-3.5 h-3.5 text-[#0A0B0A]" />
              <span>18:45 PM</span>
            </button>
          </div>
        )}
      </div>

      {/* Full-Height Interactive Viewport */}
      <div className="flex-1 relative bg-neutral-100 overflow-hidden">
        {mode === 'pano-360' ? (
          open && <Panorama360Canvas duskBlend={duskBlend} autoOrbit={false} />
        ) : (
          <iframe
            data-testid="experience-iframe"
            src={open ? src : 'about:blank'}
            title={title}
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-downloads"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
            allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope; magnetometer; camera; microphone"
            allowFullScreen
          />
        )}
      </div>
    </DialogContent>
  </Dialog>
);

export default ExperienceModal;
