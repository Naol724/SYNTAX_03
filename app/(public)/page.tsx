'use client';

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, Globe, Gamepad2, Building2, Bot,
  CheckCircle2, Star, Zap, Shield, Users, Layers, Compass,
} from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/counter";
import { TestimonialCarousel } from "@/components/ui/testimonials";
import { FAQSection } from "@/components/ui/faq";
import { ContactCTA } from "@/components/ui/cta";
import { SectionHeader } from "@/components/ui/section-header";
import { MarqueeText, cn } from "@/components/ui/motion";
import { usePublicList } from "@/lib/use-public-content";

const stats = [
  { value: 50, label: "Projects delivered", suffix: "+" },
  { value: 100, label: "Happy clients", suffix: "+" },
  { value: 5, label: "Years in business", suffix: "+" },
  { value: 30, label: "Team members", suffix: "+" },
];

const processSteps = [
  { step: "01", title: "Discover", desc: "We learn your goals, users, and constraints." },
  { step: "02", title: "Design", desc: "Wireframes and mockups you approve first." },
  { step: "03", title: "Build", desc: "Agile sprints with demos along the way." },
  { step: "04", title: "Launch", desc: "Deployment and long-term support." },
];

const benefits = [
  { icon: Shield, title: "Security first", desc: "Audit on every release" },
  { icon: Zap, title: "Fast delivery", desc: "Websites in days, apps in weeks" },
  { icon: Users, title: "Full support", desc: "We stay after launch" },
  { icon: Compass, title: "Product thinking", desc: "We plan, not just code" },
];

const CATEGORY_ICONS: Record<string, typeof Globe> = {
  Healthcare: Globe,
  Corporate: Building2,
  "E-Commerce": Globe,
  EdTech: Layers,
  Gaming: Gamepad2,
  "Chatbot / Trading": Bot,
};

const VP = { once: true, margin: "-60px" } as const;

export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 140]);
  const heroParallax = useSpring(heroY, { stiffness: 80, damping: 24 });

  const { items: portfolioItems } = usePublicList<{
    _id: string;
    title: string;
    category?: string;
    featured?: boolean;
    thumbnail?: string;
    image_url?: string;
  }>("/api/public/portfolio", "projects");

  const featuredProjects = (portfolioItems.length
    ? [...portfolioItems]
        .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
        .slice(0, 3)
    : []
  );

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Full-bleed background image with load zoom + scroll parallax */}
        <motion.div style={{ y: heroParallax }} className="absolute -inset-y-[20%] inset-x-0 -z-10">
          <motion.div
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(/images/hero-workspace.jpg)", filter: "brightness(0.55) saturate(1.08) contrast(1.03)" }}
          />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-950/70 via-gray-950/55 to-white dark:to-gray-950" />

        <div className="container-page flex min-h-[calc(100svh-3.5rem)] flex-col justify-center py-16 sm:py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Software company · Addis Ababa, Ethiopia
              </span>
            </motion.div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.08]">
              {[
                { text: "We build software", serif: false },
                { text: "that moves", serif: false },
                { text: "businesses forward.", serif: true },
              ].map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-1">
                  <motion.span
                    className={cn(
                      "block",
                      line.serif
                        ? "font-serif italic font-normal text-blue-200"
                        : "text-white"
                    )}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl"
            >
              Syntax is a full-stack product studio — websites, mobile apps,
              enterprise systems, gaming platforms, and AI-powered tools,
              delivered end to end.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link href="/contact" className="btn-white">
                Start a project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                See our work <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">Scroll</span>
          <motion.span
            animate={{ scaleY: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-px origin-top bg-white/50"
          />
        </motion.div>
      </section>

      {/* ─── Giant marquee ────────────────────────────────────── */}
      <section className="border-y border-border bg-card py-5 sm:py-6 overflow-hidden">
        <MarqueeText
          items={["Web Development", "Mobile Apps", "AI Solutions", "Cloud & DevOps", "Enterprise Systems", "UI/UX Design", "Gaming"]}
          duration={36}
        />
      </section>

      {/* ─── Stats ────────────────────────────────────────────── */}
      <section className="border-y border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ delay: i * 0.08 }}
                className="text-center lg:text-left"
              >
                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured projects ────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Selected work"
            icon={Layers}
            title="Projects we're proud of"
            description="A few recent builds across healthcare, e-commerce, enterprise, and gaming."
          />

          {featuredProjects.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-8">Projects are loading…</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredProjects.map((project, i) => {
                const Icon = CATEGORY_ICONS[project.category || ""] || Layers;
                return (
                  <motion.div
                    key={project._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VP}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      href="/projects"
                      className="group block rounded-xl border border-border bg-card overflow-hidden hover:border-primary hover:shadow-md transition-all duration-300"
                    >
                      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/30">
                        {project.thumbnail || project.image_url ? (
                          <Image
                            src={(project.thumbnail || project.image_url) as string}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Icon className="w-9 h-9 text-primary/50 group-hover:scale-105 transition-transform duration-300" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-semibold text-foreground text-[15px] leading-snug group-hover:text-primary dark:group-hover:text-primary transition-colors">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                        </div>
                        {project.category && (
                          <p className="mt-1 text-xs text-muted-foreground">{project.category}</p>
                        )}
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link href="/projects" className="btn-outline">
              View all projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Process ──────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="How we work"
            title="A clear process, no surprises"
            description="Every engagement follows the same disciplined path — so you always know what's happening."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ delay: i * 0.08 }}
                className="relative"
              >
                <span className="text-xs font-semibold text-primary tracking-widest">
                  {step.step}
                </span>
                <h3 className="mt-2 font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1 right-0 w-8 border-t border-border dark:border-gray-700 translate-x-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why us ───────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
            >
              <span className="section-label">
                <Star className="w-3.5 h-3.5" /> Why Syntax
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground leading-snug">
                A real partner, not a body shop.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
                Every project gets our full team's attention — agile planning, sprint
                delivery, security audits, and support long after launch.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Cybersecurity review on every project",
                  "Agile sprints with regular demos",
                  "Clean, documented, maintainable code",
                  "24/7 post-launch availability",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="btn-primary mt-7">
                More about us <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VP}
                  transition={{ delay: i * 0.07 }}
                  className="rounded-xl border border-border bg-card p-5 "
                >
                  <b.icon className="w-5 h-5 text-primary mb-3" />
                  <h3 className="text-sm font-semibold text-foreground">{b.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Client stories"
            title="What our clients say"
            description="Real feedback from businesses we've built for."
          />
          <TestimonialCarousel />
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────── */}
      <FAQSection />

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <ContactCTA />
    </>
  );
}
