'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { EASE } from '@/src/lib/motion';

// False until the first page has mounted, so the first load is never held invisible waiting for JavaScript.
let navigated = false;

/** A quick fade-and-settle between pages. The owner and staff tools stay instant. */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const instant = /^\/(panel|dashboard|admin)/.test(pathname);
  useEffect(() => {
    navigated = true;
  }, []);

  return (
    <motion.div
      initial={navigated && !instant ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="flex flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}
