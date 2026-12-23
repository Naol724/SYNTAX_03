"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Layers, Globe, Gamepad2, Building2, Bot, Loader2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { ContactCTA } from "@/components/ui/cta";
import { usePublicList } from "@/lib/use-public-content";

type ApiProject = {
  _id: string;
  title: string;
  slug?: string;
  description: string;
  category: string;
  thumbnail?: string;
  client?: string;
  technologies?: string[];
  projectUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  active?: boolean;
  order?: number;
};

const FALLBACK_IMAGES = ["/images/hero-workspace.jpg", "/images/office-team.jpg"];

const CATEGORY_ICONS: Record<string, typeof Globe> = {
  Healthcare: Globe,
  Corporate: Building2,
  "E-Commerce": Globe,
  EdTech: Layers,
  Gaming: Gamepad2,
  "Chatbot / Trading": Bot,
};

function hostLabel(url?: string) {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").split("/")[0];
  }
}

export default function Projects() {
  const { items: projects, loading } = usePublicList<ApiProject>(
    "/api/public/portfolio",
    "projects"
  );
  const [active, setActive] = useState("All");

  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [projects]);

  const mapped = useMemo(
    () =>
      projects.map((p) => ({
        id: p._id,
        name: p.title,
        category: p.category || "General",
        desc: p.description,
        tech: p.technologies || [],
        thumbnail: p.thumbnail,
        icon: CATEGORY_ICONS[p.category] || Layers,
        href: p.projectUrl || "#",
        url: hostLabel(p.projectUrl) || "",
      })),
    [projects]
  );

  const filtered = active === "All" ? mapped : mapped.filter((p) => p.category === active);

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950 via-blue-900 to-gray-950" />
          <div className="absolute inset-0 dot-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_100%,black,transparent)]" />
          <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
              {loading ? "Loading…" : `${mapped.length} projects delivered`}
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Our work
            </h1>
            <p className="mt-5 text-base sm:text-lg text-blue-100/80 leading-relaxed max-w-xl">
              Real products for real clients — across healthcare, e-commerce,
              enterprise, and gaming.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Filter + grid ────────────────────────────────────── */}
      <section className="py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active === cat
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto text-xs text-muted-foreground">
              {filtered.length} project{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-16">No projects published yet.</p>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, i) => {
                  const Icon = project.icon;
                  return (
                    <motion.div
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="group flex flex-col h-full rounded-xl border border-border bg-card overflow-hidden hover:border-primary hover:shadow-md transition-all duration-300">
                        <div className="relative h-36 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/30 flex items-center justify-center overflow-hidden">
                          {project.thumbnail ? (
                            <Image
                              src={project.thumbnail}
                              alt={project.name}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <>
                              <Image
                                src={FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]}
                                alt={project.name}
                                fill
                                className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
                              <Icon className="absolute bottom-2.5 right-2.5 w-5 h-5 text-white/90" />
                            </>
                          )}
                        </div>
                        <div className="flex flex-col flex-1 p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-semibold text-foreground text-[15px] leading-snug group-hover:text-primary dark:group-hover:text-primary transition-colors">
                              {project.name}
                            </h3>
                            <span className="text-[11px] font-medium text-muted-foreground bg-muted rounded-full px-2.5 py-0.5 flex-shrink-0">
                              {project.category}
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                            {project.desc}
                          </p>
                          {project.tech.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {project.tech.slice(0, 4).map((t) => (
                                <span
                                  key={t}
                                  className="text-[11px] font-medium text-muted-foreground bg-muted/60 rounded-md px-2 py-0.5"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                            {project.href !== "#" ? (
                              <a
                                href={project.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
                              >
                                {project.url || "Visit"} <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            ) : (
                              <span className="text-xs text-muted-foreground">Internal project</span>
                            )}
                            <span className={`h-1.5 w-1.5 rounded-full ${project.href !== "#" ? "bg-emerald-500" : "bg-gray-300 dark:bg-gray-600"}`} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
