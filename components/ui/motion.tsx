'use client';

import { motion, AnimatePresence, HTMLMotionProps, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Animation variants
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Motion components with common props
interface MotionProps extends HTMLMotionProps<'div'> {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function FadeInUp({ children, className, delay = 0, duration = 0.5, ...props }: MotionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: 'easeOut' }}
      variants={fadeInUp}
      className={className}
      {...(props as object)}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({ children, className, delay = 0, duration = 0.4 }: MotionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration, delay, ease: 'easeOut' }}
      variants={fadeIn}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideInLeft({ children, className, delay = 0, duration = 0.5 }: MotionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration, delay, ease: 'easeOut' }}
      variants={slideInLeft}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideInRight({ children, className, delay = 0, duration = 0.5 }: MotionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration, delay, ease: 'easeOut' }}
      variants={slideInRight}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({ children, className, delay = 0, duration = 0.4 }: MotionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration, delay, ease: 'easeOut' }}
      variants={scaleIn}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className, delay = 0 }: MotionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={staggerContainer}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, delay = 0 }: MotionProps) {
  return (
    <motion.div
      variants={staggerItem}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Page transition wrapper
interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  // No enter animation — keeps route changes feeling instant
  return <div className={className}>{children}</div>;
}

// Hover card wrapper
interface HoverCardProps {
  children: React.ReactNode;
  className?: string;
  scale?: number;
}

export function HoverCard({ children, className, scale = 1.02 }: HoverCardProps) {
  return (
    <motion.div
      whileHover={{ scale, y: -4 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Animated counter
interface CounterProps {
  value: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

export function Counter({ value, duration = 2, className, suffix = '', prefix = '' }: CounterProps) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={className}
    >
      {prefix}{value.toLocaleString()}{suffix}
    </motion.span>
  );
}

// Magnetic button effect
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
}

export function MagneticButton({ children, className }: MagneticButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Premium scroll effects ────────────────────────────────

/**
 * Scroll-linked vertical parallax. Wrap any element; it drifts
 * `distance` px against scroll direction while inside the viewport.
 */
export function Parallax({
  children,
  distance = 60,
  className,
}: {
  children: React.ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const smoothY = useSpring(y, { stiffness: 60, damping: 20 });
  return (
    <motion.div ref={ref} style={{ y: smoothY }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Cinematic image reveal: scales up from `from` and wipes in via
 * clip-path the first time it enters the viewport.
 */
export function RevealImage({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(8% 8% 8% 8% round 16px)', scale: 0.94, opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Giant scrolling text band. `items` are joined with a separator glyph.
 */
export function MarqueeText({
  items,
  className = '',
  itemClassName = '',
  duration = 40,
  outline = false,
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
  duration?: number;
  outline?: boolean;
}) {
  const row = [...items, ...items];
  return (
    <div className={cn('relative overflow-hidden mask-fade-x', className)}>
      <div
        className="flex w-max items-center gap-8 whitespace-nowrap animate-marquee"
        style={{ animationDuration: `${duration}s` }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span
              className={cn(
                'text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight uppercase',
                outline ? 'text-stroke' : 'text-foreground/90',
                itemClassName
              )}
            >
              {item}
            </span>
            <span className={cn('text-2xl sm:text-4xl', outline ? 'text-primary/50' : 'text-primary/60')}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

// Reveal on scroll
interface RevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right';
  distance?: number;
  className?: string;
}

export function Reveal({ children, direction = 'up', distance = 20, className }: RevealProps) {
  const variants = {
    hidden: {
      opacity: 0,
      x: direction === 'left' ? -distance : direction === 'right' ? distance : 0,
      y: direction === 'up' ? distance : 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}