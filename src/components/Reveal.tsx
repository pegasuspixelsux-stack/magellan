'use client';

import { useEffect, useRef } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { EASE } from '@/src/lib/motion';

/**
 * Settles a block into place the first time it scrolls into view. The server renders it visible:
 * only blocks still below the screen are hidden, once scripts are running.
 */
export default function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const waiting = useRef(false);

  useEffect(() => {
    if (ref.current && ref.current.getBoundingClientRect().top > window.innerHeight) {
      waiting.current = true;
      controls.set({ opacity: 0, y: 24 });
    }
  }, [controls]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={controls}
      viewport={{ once: true, amount: 'some' }}
      onViewportEnter={() => {
        if (waiting.current) void controls.start({ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay } });
      }}
    >
      {children}
    </motion.div>
  );
}
