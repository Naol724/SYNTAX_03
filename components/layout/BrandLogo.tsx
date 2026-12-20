import Image from "next/image";

interface BrandLogoProps {
  /** Outer tile size in px */
  size?: number;
  className?: string;
  priority?: boolean;
}

/**
 * Official Syntax logo on a white tile — the artwork is dark-on-transparent,
 * so the light backing keeps it visible in both light and dark modes.
 */
export function BrandLogo({ size = 40, className, priority = false }: BrandLogoProps) {
  const inner = Math.round(size * 0.78);
  return (
    <span
      className={`inline-flex flex-shrink-0 items-center justify-center rounded-xl border border-border bg-white shadow-sm ${className ?? ""}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.png"
        alt="Syntax Software Solutions"
        width={inner}
        height={inner}
        className="object-contain"
        priority={priority}
      />
    </span>
  );
}
