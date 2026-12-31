import type { CSSProperties, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds. */
  delay?: number;
  /** Initial vertical offset in pixels. */
  y?: number;
  style?: CSSProperties;
}

/**
 * Scroll reveal built on Framer Motion. Animates transform and opacity only,
 * runs once per element and respects prefers-reduced-motion.
 */
export function Reveal({ children, className, delay = 0, y = 26, style }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn('reveal', className)}
      style={style}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.68, delay: Math.min(delay, 0.45), ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
