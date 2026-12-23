import type { LucideIcon } from "lucide-react";

const BAR_HEIGHTS = [35, 55, 42, 70, 50, 82, 60];

/**
 * CSS-only "sample app" placeholder for project cards — a miniature window
 * mockup with chart bars. Used when a project has no real thumbnail, so no
 * stock photography is needed.
 */
export function ProjectVisual({
  icon: Icon,
  seed = 0,
}: {
  icon: LucideIcon;
  seed?: number;
}) {
  const bars = BAR_HEIGHTS.map((_, k) => BAR_HEIGHTS[(k + seed) % BAR_HEIGHTS.length]);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
      <div className="absolute inset-0 flex items-center justify-center p-5">
        <div className="w-full max-w-[190px] rounded-lg border border-border/70 bg-card/90 shadow-sm overflow-hidden backdrop-blur-sm">
          <div className="flex items-center gap-1 border-b border-border/60 px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
            <span className="ml-1.5 h-1 w-9 rounded bg-muted" />
          </div>
          <div className="space-y-1.5 p-2.5">
            <div className="h-1.5 w-3/5 rounded bg-muted" />
            <div className="h-1 w-2/5 rounded bg-muted/60" />
            <div className="flex h-9 items-end gap-1 pt-1">
              {bars.map((h, k) => (
                <span
                  key={k}
                  className="flex-1 rounded-sm bg-primary/25 dark:bg-primary/30"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg border border-border/60 bg-card/80 shadow-sm backdrop-blur-sm">
        <Icon className="h-3.5 w-3.5 text-primary" />
      </div>
    </div>
  );
}
