'use client';

import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { SocialBar } from "@/components/ui/social";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Website Development",
  "Mobile Applications",
  "Gaming Platforms",
  "Enterprise Systems",
  "Bot Development",
  "Cloud & DevOps",
];

const contact = [
  { icon: MapPin, label: "Bole Dembel, Amir Commercial Complex, Addis Ababa" },
  { icon: Phone, label: "+251 945 455 141" },
  { icon: Mail, label: "syntaxsoftwaresolution@gmail.com" },
  { icon: Clock, label: "Mon–Fri 8AM–6PM · Support 24/7" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted text-muted-foreground dark:bg-background dark:text-muted-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="inline-flex mb-4" aria-label="Syntax Software Solutions — home">
              <BrandLogo size={44} />
            </Link>
            <p className="text-sm leading-relaxed max-w-sm mb-5">
              Full-stack software company in Addis Ababa, Ethiopia. Websites, mobile apps,
              enterprise systems, and AI-powered products — built to last.
            </p>
            <SocialBar />
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              {contact.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-start gap-2.5">
                  <Icon className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm leading-snug">{label}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 mt-5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
            >
              Start a project <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {year} Syntax Software Solutions. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
            <span>syntaxsoftwaresolution.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
