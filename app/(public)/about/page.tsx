'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, Target, Eye, Award, Lightbulb, Zap, Heart, MapPin,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Parallax } from "@/components/ui/motion";
import { TeamGrid } from "@/components/ui/team";
import { ContactCTA } from "@/components/ui/cta";

const timeline = [
  { year: "2019", event: "Founded in Addis Ababa by a small team with big ambitions." },
  { year: "2020", event: "Launched our first gaming platform — an offline bingo caller system." },
  { year: "2021", event: "Expanded into web development and enterprise solutions." },
  { year: "2022", event: "Became one of Ethiopia's leading software companies." },
  { year: "2023", event: "Launched Telegram bots and AI-powered products." },
  { year: "2024", event: "Now serving clients worldwide, rooted in Ethiopia." },
];

const values = [
  { icon: Lightbulb, title: "Innovation", desc: "We explore new technologies and creative approaches to stay ahead." },
  { icon: Award, title: "Quality", desc: "Rigorous testing and QA on every project we deliver." },
  { icon: Zap, title: "Efficiency", desc: "On-time delivery without cutting corners." },
  { icon: Heart, title: "Passion", desc: "We love what we do — and it shows in the work." },
];

const stats = [
  { value: "50+", label: "Projects delivered" },
  { value: "100+", label: "Happy clients" },
  { value: "5+", label: "Years active" },
  { value: "30+", label: "Team members" },
];

const leadership = [
  { name: "Nathenal Teklay", role: "CEO & Co-Founder", initials: "NT", bio: "Leads business strategy, vision, and client relationships. Passionate about building Ethiopia's tech ecosystem." },
  { name: "Leulseged Lemma", role: "CTO & Co-Founder", initials: "LL", bio: "Oversees technical architecture and engineering standards. Full-stack expert with 10+ years of experience." },
];

const VP = { once: true, margin: "-60px" } as const;

export default function About() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Parallax distance={48} className="absolute -inset-y-12 inset-x-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url(/images/office-team.jpg)", filter: "brightness(0.45)" }}
            />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/60 via-gray-950/75 to-white dark:to-gray-950" />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
              <MapPin className="w-3.5 h-3.5" /> Addis Ababa · Est. 2019
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Building the digital future of Ethiopia.
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg text-white/80 leading-relaxed">
              A product-led, design-driven studio helping businesses across Ethiopia and
              beyond grow through world-class software.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Who we are + stats ───────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP}>
              <span className="section-label"><Target className="w-3.5 h-3.5" /> Who we are</span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground leading-snug">
                Not a body shop — a real software partner.
              </h2>
              <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2019 in Addis Ababa, Syntax Software Solutions started with a
                  mission to bring world-class software to Ethiopian businesses. From a small
                  team of passionate developers, we've grown into a full software house
                  serving healthcare, gaming, e-commerce, and enterprise clients.
                </p>
                <p>
                  Every project gets our full attention — from discovery and design through
                  development, deployment, and long-term support. We run security reviews on
                  everything we ship and deliver in agile sprints.
                </p>
              </div>
              <Link href="/contact" className="btn-primary mt-7">
                Work with us <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ delay: 0.1 }}
              className="rounded-xl border border-border bg-muted p-6 sm:p-8 dark:bg-card"
            >
              <div className="grid grid-cols-2 gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-border pt-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium text-foreground">Headquarters</p>
                    <p className="text-muted-foreground">Bole Dembel, Amir Commercial Complex, Addis Ababa</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Mission & vision ─────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Our direction"
            title="Mission & vision"
            description="The principles that shape everything we do."
          />
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              className="rounded-xl border border-border bg-card p-6 dark:bg-background"
            >
              <Target className="w-5 h-5 text-primary mb-4" />
              <h3 className="font-semibold text-foreground">Our mission</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                To build modern software products for ambitious businesses — designed,
                developed, launched, and supported with confidence.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ delay: 0.08 }}
              className="rounded-xl border border-border bg-card p-6 dark:bg-background"
            >
              <Eye className="w-5 h-5 text-primary mb-4" />
              <h3 className="font-semibold text-foreground">Our vision</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                To be the most trusted software partner in Ethiopia and East Africa — known
                for quality, reliability, and real impact on the local tech ecosystem.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Values ───────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Core values"
            title="How we operate"
            description="Principles that guide every line of code and every client conversation."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ delay: i * 0.07 }}
                className="rounded-xl border border-border bg-card p-5 "
              >
                <v.icon className="w-5 h-5 text-primary mb-3" />
                <h3 className="text-sm font-semibold text-foreground">{v.title}</h3>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Timeline ─────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Our journey"
            title="Six years of building"
            description="From a two-person idea to a full software house."
          />
          <div className="max-w-2xl mx-auto">
            <div className="relative pl-6 sm:pl-8">
              <div className="absolute left-0 top-1.5 bottom-1.5 w-px bg-gray-300 dark:bg-gray-700" />
              <div className="space-y-6">
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VP}
                    transition={{ delay: i * 0.05 }}
                    className="relative"
                  >
                    <span className="absolute -left-6 sm:-left-8 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary ring-4 ring-blue-600/15" />
                    <div className="flex items-baseline gap-3">
                      <span className="text-sm font-semibold text-primary w-10 flex-shrink-0">{item.year}</span>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Leadership + team ────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="People"
            title="The team behind the code"
            description="Founders and engineers passionate about building exceptional software."
          />

          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-12">
            {leadership.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VP}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 "
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {m.initials}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{m.name}</h3>
                  <p className="text-xs font-medium text-primary">{m.role}</p>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{m.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <TeamGrid columns={4} />

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Plus <span className="font-semibold text-foreground">30+</span> developers across full-stack, mobile, backend & DevOps.
          </p>
        </div>
      </section>

      {/* ─── Community ────────────────────────────────────────── */}
      <section className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 px-6 py-10 sm:px-10 text-white"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-200 mb-3">
                  <Heart className="w-3.5 h-3.5" /> Community
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">Building more than software</h2>
                <p className="mt-3 text-sm text-blue-100/90 leading-relaxed">
                  Beyond code, we invest in community — including Syntax FC, our company
                  football team. The same teamwork that wins matches is what ships great products.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { v: "2020", l: "Founded" },
                  { v: "15+", l: "Players" },
                  { v: "5", l: "Trophies" },
                ].map((s) => (
                  <div key={s.l} className="rounded-lg bg-white/10 px-3 py-4">
                    <div className="text-xl font-semibold">{s.v}</div>
                    <div className="mt-1 text-[11px] text-blue-200">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
