import React from 'react';
import { motion } from 'framer-motion';

const LINE = 'font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text';

/** Shown on phones in place of the apps that need a larger screen. */
export const ViewportNotice: React.FC<{ returnTo?: string }> = ({ returnTo = 'Apps' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="flex md:hidden flex-col items-center justify-center w-full h-[calc(100svh-81px)] bg-primary text-center px-6 gap-8 overflow-hidden relative z-50 pointer-events-auto"
  >
    <div className="flex justify-between text-secondary-fixed font-label-mono text-[14px] uppercase tracking-widest w-full max-w-sm">
      <span>Notice</span>
      <span>Viewport Too Small</span>
    </div>

    <h2 className="font-display text-[clamp(2.5rem,10vw,4rem)] leading-[0.9] tracking-tighter uppercase text-on-primary font-extrabold m-0 glitch-text" data-splitting="">
      Access Denied
    </h2>

    <div className="flex flex-col gap-2 items-center justify-center">
      <p className={LINE} data-splitting="">This application requires a larger viewport.</p>
      <p className={LINE} data-splitting="">Please try again on a computer.</p>
    </div>

    <a
      href="/creative-instruments-and-explorers"
      data-astro-reload
      className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-on-primary border border-on-primary/40 hover:border-on-primary hover:bg-on-primary hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
    >
      <span className="w-1 h-1 rounded-full bg-on-primary/60 group-hover:bg-primary transition-colors"></span>
      Return to {returnTo}
    </a>
  </motion.div>
);
