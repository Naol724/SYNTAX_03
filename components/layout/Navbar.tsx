"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Menu, X, ArrowUpRight, Settings } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 10);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    navLinks.forEach((link) => {
      try {
        router.prefetch(link.href);
      } catch {
        /* ignore */
      }
    });
  }, [router]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`sticky top-0 z-[200] transition-[background-color,box-shadow,border-color] duration-200 ${
        scrolled
          ? "bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-border"
          : "bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link href="/" prefetch className="flex items-center group" aria-label="Syntax Software Solutions — home">
            <BrandLogo size={40} priority className="transition-transform duration-200 group-hover:scale-105" />
          </Link>

          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium tracking-tight transition-colors ${
                    active
                      ? "text-primary bg-blue-50 dark:bg-blue-950/40"
                      : "text-muted-foreground hover:text-foreground dark:hover:text-white hover:bg-muted dark:hover:bg-gray-800/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/admin/dashboard"
              prefetch
              aria-label="Admin dashboard"
              className="flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-primary dark:text-muted-foreground dark:hover:text-primary hover:bg-muted dark:hover:bg-muted transition-colors"
            >
              <Settings className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              prefetch
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-hover transition-colors"
            >
              Start a project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <Link
              href="/admin/dashboard"
              prefetch
              aria-label="Admin dashboard"
              className="flex items-center justify-center w-9 h-9 rounded-md text-muted-foreground"
            >
              <Settings className="w-4 h-4" />
            </Link>
            <button
              type="button"
              className="p-2 rounded-md text-muted-foreground hover:bg-muted dark:hover:bg-muted"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-0.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-primary bg-blue-50 dark:bg-blue-950/40"
                  : "text-foreground hover:bg-muted dark:hover:bg-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            prefetch
            onClick={() => setMobileOpen(false)}
            className="btn-primary w-full justify-center mt-2"
          >
            Start a project
          </Link>
        </div>
      )}
    </nav>
  );
}
