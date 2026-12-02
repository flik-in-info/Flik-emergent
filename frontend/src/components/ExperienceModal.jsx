import React from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';

const ExperienceModal = ({ open, onOpenChange, title, subtitle, src }) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent
      data-testid="experience-modal"
      className="!max-w-none w-screen h-[100dvh] sm:rounded-none p-0 gap-0 border-0 bg-white left-0 top-0 translate-x-0 translate-y-0 flex flex-col"
    >
      <DialogTitle className="sr-only">{title}</DialogTitle>
      <DialogDescription className="sr-only">{subtitle}</DialogDescription>

      {/* Light Studio Chrome Top Bar */}
      <div className="shrink-0 flex items-center justify-between px-4 py-3 sm:px-6 bg-white border-b border-black/10 pr-14">
        <div>
          <p className="text-neutral-500 text-[10px] sm:text-xs font-mono uppercase tracking-wider">
            {subtitle}
          </p>
          <h2 className="text-[#0A0B0A] text-sm sm:text-lg font-medium">{title}</h2>
        </div>
      </div>

      {/* Full-Height Interactive Viewport */}
      <div className="flex-1 relative bg-neutral-900">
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
      </div>
    </DialogContent>
  </Dialog>
);

export default ExperienceModal;
