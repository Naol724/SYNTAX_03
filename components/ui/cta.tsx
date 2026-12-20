'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';
import { cn } from './motion';

interface CTAProps {
  title: string;
  description?: string;
  primaryButton?: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
  variant?: 'default' | 'gradient' | 'dark' | 'minimal';
  className?: string;
}

export function CTA({
  title,
  description,
  primaryButton,
  secondaryButton,
  variant = 'gradient',
  className = '',
}: CTAProps) {
  const variants = {
    default: 'bg-muted',
    gradient: 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white',
    dark: 'bg-gray-900 dark:bg-gray-950 text-white',
    minimal: 'bg-transparent',
  };

  return (
    <section className={cn('py-20', variants[variant], className)}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className={cn(
            'text-2xl sm:text-3xl font-semibold tracking-tight mb-4',
            variant === 'default' || variant === 'minimal'
              ? 'text-foreground'
              : 'text-white'
          )}>
            {title}
          </h2>

          {description && (
            <p className={cn(
              'mb-8 text-lg max-w-2xl mx-auto',
              variant === 'default' || variant === 'minimal'
                ? 'text-muted-foreground'
                : 'text-blue-100'
            )}>
              {description}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4">
            {primaryButton && (
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href={primaryButton.href}
                  className={cn(
                    'inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all',
                    variant === 'gradient'
                      ? 'bg-card text-primary hover:bg-muted shadow-lg'
                      : variant === 'dark'
                      ? 'bg-primary text-white hover:bg-primary-hover'
                      : 'bg-primary text-white hover:bg-primary-hover shadow-lg shadow-blue-500/25'
                  )}
                >
                  {primaryButton.text}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            )}

            {secondaryButton && (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href={secondaryButton.href}
                  className={cn(
                    'inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all',
                    variant === 'gradient' || variant === 'dark'
                      ? 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                      : 'text-muted-foreground hover:text-foreground dark:hover:text-white'
                  )}
                >
                  {secondaryButton.text}
                </Link>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Contact CTA — compact brand band
export function ContactCTA() {
  return (
    <section className="border-t border-blue-800/30 bg-primary-hover text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Ready to start your project?
            </h2>
            <p className="mt-2 text-sm text-blue-100/90 max-w-md">
              Tell us what you&apos;re building — we&apos;ll reply within 24 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card text-primary text-sm font-medium hover:bg-muted transition-colors"
            >
              Get in touch <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+251945455141"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/30 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4" /> +251 945 455 141
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}