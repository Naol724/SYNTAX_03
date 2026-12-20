'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, Loader2 } from 'lucide-react';
import { initialsFromName, usePublicList } from '@/lib/use-public-content';

type ApiTestimonial = {
  _id: string;
  name: string;
  company?: string;
  content: string;
  rating?: number;
  image?: string;
  active?: boolean;
  featured?: boolean;
};

type ViewTestimonial = {
  id: string;
  name: string;
  company: string;
  quote: string;
  stars: number;
  initials: string;
};

function toView(t: ApiTestimonial): ViewTestimonial {
  return {
    id: t._id,
    name: t.name,
    company: t.company || '',
    quote: t.content,
    stars: Math.min(5, Math.max(1, Number(t.rating) || 5)),
    initials: initialsFromName(t.name),
  };
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

interface TestimonialCarouselProps {
  autoPlay?: boolean;
  interval?: number;
}

export function TestimonialCarousel({ autoPlay = true, interval = 6000 }: TestimonialCarouselProps) {
  const { items, loading } = usePublicList<ApiTestimonial>(
    '/api/public/testimonials',
    'testimonials'
  );
  const testimonials = items.map(toView);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [testimonials.length]);

  useEffect(() => {
    if (!autoPlay || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, testimonials.length, currentIndex]);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!testimonials.length) {
    return <p className="text-center text-sm text-muted-foreground py-8">No testimonials yet.</p>;
  }

  const current = testimonials[currentIndex];

  return (
    <div className="max-w-3xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.figure
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="relative rounded-xl border border-border bg-card p-6 sm:p-8 "
        >
          <Quote className="absolute top-5 right-6 w-7 h-7 text-blue-100 dark:text-blue-900/40" />
          <Stars count={current.stars} />
          <blockquote className="mt-4 text-[15px] sm:text-base text-foreground leading-relaxed">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-xs font-semibold">
              {current.initials}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{current.name}</p>
              {current.company && (
                <p className="text-xs text-muted-foreground">{current.company}</p>
              )}
            </div>
          </figcaption>
        </motion.figure>
      </AnimatePresence>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-1.5">
          {testimonials.map((t, index) => (
            <button
              key={t.id}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === currentIndex ? 'w-6 bg-primary' : 'w-1.5 bg-gray-300 dark:bg-gray-600'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            className="w-8 h-8 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:bg-muted dark:hover:bg-muted transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
            className="w-8 h-8 rounded-md bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface TestimonialsGridProps {
  columns?: 2 | 3;
}

export function TestimonialsGrid({ columns = 3 }: TestimonialsGridProps) {
  const { items, loading } = usePublicList<ApiTestimonial>(
    '/api/public/testimonials',
    'testimonials'
  );
  const testimonials = items.map(toView);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!testimonials.length) {
    return <p className="text-center text-sm text-muted-foreground py-8">No testimonials yet.</p>;
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''} gap-4`}>
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: index * 0.06 }}
          className="relative rounded-xl border border-border bg-card p-5 "
        >
          <Quote className="absolute top-4 right-4 w-5 h-5 text-blue-100 dark:text-blue-900/40" />
          <Stars count={testimonial.stars} />
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <div className="mt-4 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950/50 text-primary flex items-center justify-center text-xs font-semibold">
              {testimonial.initials}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
              {testimonial.company && (
                <p className="text-xs text-muted-foreground">{testimonial.company}</p>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
