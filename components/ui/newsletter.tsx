'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { cn } from './motion';

const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  name: z.string().optional(),
});

type NewsletterForm = z.infer<typeof newsletterSchema>;

interface NewsletterProps {
  className?: string;
  variant?: 'default' | 'minimal' | 'featured';
  title?: string;
  description?: string;
  placeholder?: string;
}

export function Newsletter({
  className = '',
  variant = 'default',
  title = 'Stay updated',
  description = 'Get the latest tech insights and company news in your inbox.',
  placeholder = 'you@email.com',
}: NewsletterProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterForm>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '', name: '' },
  });

  const onSubmit = async (data: NewsletterForm) => {
    setError(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || 'Something went wrong. Please try again.');
        return;
      }
      setIsSubmitted(true);
      reset();
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  const featured = variant === 'featured';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        featured && 'rounded-xl bg-blue-700 px-6 py-10 sm:px-10 text-white',
        className
      )}
    >
      {isSubmitted ? (
        <div className="flex items-center gap-3">
          <CheckCircle2 className={cn('w-5 h-5 flex-shrink-0', featured ? 'text-blue-200' : 'text-emerald-500')} />
          <p className={cn('text-sm', featured ? 'text-blue-100' : 'text-gray-600 dark:text-gray-400')}>
            Thanks for subscribing — you&apos;ll hear from us soon.
          </p>
        </div>
      ) : (
        <div className="max-w-xl">
          <h3 className={cn('text-lg font-semibold', featured ? 'text-white' : 'text-gray-900 dark:text-white')}>
            {title}
          </h3>
          <p className={cn('mt-1.5 text-sm', featured ? 'text-blue-100/90' : 'text-gray-500 dark:text-gray-400')}>
            {description}
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col sm:flex-row gap-2.5">
            <input
              {...register('email')}
              type="email"
              placeholder={placeholder}
              className={cn(
                'flex-1 px-4 py-2.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2',
                featured
                  ? 'bg-white/10 border-white/25 text-white placeholder:text-white/50 focus:ring-white/30'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-blue-500/40 focus:border-blue-500'
              )}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-60',
                featured
                  ? 'bg-white text-blue-800 hover:bg-blue-50'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              )}
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Subscribe <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>
          {(errors.email || error) && (
            <p className={cn('mt-2 text-xs', featured ? 'text-red-200' : 'text-red-500')}>
              {errors.email?.message || error}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}
