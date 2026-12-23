"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe, Smartphone, Gamepad2, Building2, Bot, Palette,
  Cloud, Headset, ArrowRight, CheckCircle2, Layers, Loader2,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { TestimonialsGrid } from "@/components/ui/testimonials";
import { FAQSection } from "@/components/ui/faq";
import { ContactCTA } from "@/components/ui/cta";
import { usePublicList } from "@/lib/use-public-content";

type ApiService = {
  _id: string;
  name: string;
  description: string;
  shortDescription?: string;
  category?: string;
  languages?: string[];
  icon?: string;
  price?: string;
  active?: boolean;
  featured?: boolean;
  order?: number;
};

const ICON_MAP: Record<string, React.ReactNode> = {
  globe: <Globe className="w-5 h-5" />,
  website: <Globe className="w-5 h-5" />,
  smartphone: <Smartphone className="w-5 h-5" />,
  mobile: <Smartphone className="w-5 h-5" />,
  gamepad: <Gamepad2 className="w-5 h-5" />,
  gaming: <Gamepad2 className="w-5 h-5" />,
  building: <Building2 className="w-5 h-5" />,
  enterprise: <Building2 className="w-5 h-5" />,
  bot: <Bot className="w-5 h-5" />,
  ai: <Bot className="w-5 h-5" />,
  palette: <Palette className="w-5 h-5" />,
  design: <Palette className="w-5 h-5" />,
  cloud: <Cloud className="w-5 h-5" />,
  headset: <Headset className="w-5 h-5" />,
  support: <Headset className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
};

function pickIcon(service: ApiService, index: number) {
  const key = (service.icon || service.category || service.name || "")
    .toLowerCase()
    .replace(/[^a-z]/g, " ")
    .trim()
    .split(/\s+/)[0];
  if (key && ICON_MAP[key]) return ICON_MAP[key];
  const fallbacks = [
    <Globe key="g" className="w-5 h-5" />,
    <Smartphone key="s" className="w-5 h-5" />,
    <Gamepad2 key="ga" className="w-5 h-5" />,
    <Building2 key="b" className="w-5 h-5" />,
    <Bot key="bo" className="w-5 h-5" />,
    <Palette key="p" className="w-5 h-5" />,
    <Cloud key="c" className="w-5 h-5" />,
    <Headset key="h" className="w-5 h-5" />,
  ];
  return fallbacks[index % fallbacks.length];
}

const process = [
  { step: "01", title: "Discover", desc: "Focused kickoff to understand goals, users, and requirements." },
  { step: "02", title: "Design", desc: "Wireframes and mockups approved before any code is written." },
  { step: "03", title: "Build", desc: "Agile sprints with demos, clean code, and security reviews." },
  { step: "04", title: "Launch", desc: "Deployment, handover, and ongoing support after go-live." },
];

const commitments = [
  "Security audit on every project",
  "Full product lifecycle ownership",
  "Clean, documented code",
  "24/7 post-launch support",
  "Agile delivery with demos",
  "Senior team on every account",
];

const VP = { once: true, margin: "-60px" } as const;

export default function Services() {
  const { items: services, loading } = usePublicList<ApiService>(
    "/api/public/services",
    "services"
  );

  const display = services.map((s, index) => ({
    id: s._id,
    title: s.name,
    tagline: s.shortDescription || s.category || "",
    description: s.description,
    features: (s.languages || []).length
      ? s.languages!
      : [s.category, s.price].filter(Boolean) as string[],
    icon: pickIcon(s, index),
  }));

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(/images/office-team.jpg)", filter: "brightness(0.4)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-900/70 to-gray-950" />
          <div className="absolute inset-0 dot-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_100%,black,transparent)]" />
          <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
              {loading ? "Loading…" : `${display.length} service areas`}
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Services
            </h1>
            <p className="mt-5 text-base sm:text-lg text-blue-100/80 leading-relaxed max-w-xl">
              End-to-end product development — from discovery and design through
              launch and long-term support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Services grid ────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="What we do"
            title="Complete software solutions"
            description="From concept to launch and beyond — for businesses of every size."
          />

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : display.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-12">No services published yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {display.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VP}
                  transition={{ delay: Math.min(i * 0.05, 0.3) }}
                  id={service.id}
                  className="scroll-mt-24 group rounded-xl border border-border bg-card p-6  hover:border-primary hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="icon-box">
                      {service.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground text-[15px] group-hover:text-primary dark:group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      {service.tagline && (
                        <p className="text-xs text-muted-foreground mt-0.5">{service.tagline}</p>
                      )}
                    </div>
                  </div>

                  {service.description && (
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  )}

                  {service.features.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                      {service.features.map((feature, j) => (
                        <span
                          key={`${service.id}-${j}`}
                          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  )}

                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
                  >
                    Get started <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Process ──────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Our process"
            title="How we work"
            description="Agile, transparent, and delivery-focused."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ delay: i * 0.08 }}
              >
                <span className="text-xs font-semibold text-primary tracking-widest">{step.step}</span>
                <h3 className="mt-2 font-semibold text-foreground text-[15px]">{step.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Commitments ──────────────────────────────────────── */}
      <section className="py-12 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-2.5">
            {commitments.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground  dark:text-muted-foreground"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Client feedback"
            title="What clients say"
          />
          <TestimonialsGrid columns={3} />
        </div>
      </section>

      <FAQSection />
      <ContactCTA />
    </>
  );
}
