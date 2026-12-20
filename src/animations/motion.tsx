import { useEffect, useRef, useState } from 'react';
import { motion, useInView, type HTMLMotionProps } from 'framer-motion';

export const SANCTUARY_EASE = [0.16, 1, 0.3, 1] as const;

interface FadeRevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  y?: number;
  duration?: number;
}

export function FadeReveal({
  children,
  delay = 0,
  y = 20,
  duration = 0.72,
  className,
  ...rest
}: FadeRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: SANCTUARY_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface EditorialMaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialMaskReveal({
  children,
  delay = 0,
  className = '',
}: EditorialMaskRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, delay, ease: SANCTUARY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedStatProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

export function AnimatedStat({ value, suffix = '', decimals = 0 }: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}
