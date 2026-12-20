'use client';

import {
  Globe, Smartphone, Gamepad2, Building2, Bot, Cloud, Palette, Headset, Layers, Loader2
} from "lucide-react";
import { usePublicList } from "@/lib/use-public-content";

type ApiService = {
  _id: string;
  name: string;
  category?: string;
  icon?: string;
};

const ICON_CYCLE = [Globe, Smartphone, Gamepad2, Building2, Bot, Cloud, Palette, Headset, Layers];

const ICON_BY_KEY: Record<string, typeof Globe> = {
  globe: Globe,
  website: Globe,
  smartphone: Smartphone,
  mobile: Smartphone,
  gamepad: Gamepad2,
  gaming: Gamepad2,
  building: Building2,
  enterprise: Building2,
  bot: Bot,
  cloud: Cloud,
  palette: Palette,
  design: Palette,
  headset: Headset,
  support: Headset,
};

/**
 * Compact infinite marquee of service names — a lightweight divider
 * between the hero and content sections.
 */
export function ServicesMarquee() {
  const { items, loading } = usePublicList<ApiService>("/api/public/services", "services");

  const services = items.map((s, i) => {
    const key = (s.icon || s.category || s.name || "")
      .toLowerCase()
      .replace(/[^a-z]/g, " ")
      .trim()
      .split(/\s+/)[0];
    return {
      id: s._id,
      title: s.name,
      Icon: (key && ICON_BY_KEY[key]) || ICON_CYCLE[i % ICON_CYCLE.length],
    };
  });

  const duplicated = services.length > 0 ? [...services, ...services] : [];

  return (
    <div className="relative overflow-hidden border-y border-border bg-card py-5 dark:bg-background">
      {loading ? (
        <div className="flex justify-center py-2">
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
        </div>
      ) : duplicated.length === 0 ? null : (
        <div className="relative group">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white dark:from-gray-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white dark:from-gray-950 to-transparent z-10 pointer-events-none" />

          <div className="flex w-max gap-8 animate-marquee-fast group-hover:[animation-play-state:paused]">
            {duplicated.map((service, index) => (
              <span
                key={`${service.id}-${index}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground whitespace-nowrap"
              >
                <service.Icon className="w-4 h-4 text-primary opacity-70" />
                {service.title}
                <span className="ml-6 h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-700" />
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
