interface BrandLogoProps {
  /** Outer tile size in px */
  size?: number;
  className?: string;
  priority?: boolean;
}

const LOGO_MASK = {
  WebkitMaskImage: "url(/logo.png)",
  WebkitMaskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskImage: "url(/logo.png)",
  maskSize: "contain",
  maskRepeat: "no-repeat",
  maskPosition: "center",
} as const;

/**
 * Official Syntax logo rendered in brand blue via CSS mask — the source
 * artwork is dark-on-transparent, so masking keeps it crisp and recolorable.
 * The light tile backing keeps it visible in both light and dark modes.
 */
export function BrandLogo({ size = 40, className }: BrandLogoProps) {
  const inner = Math.round(size * 0.88);
  return (
    <span
      className={`inline-flex flex-shrink-0 items-center justify-center rounded-xl border border-gray-300 bg-white shadow-sm dark:border-gray-500 ${className ?? ""}`}
      style={{ width: size, height: size }}
    >
      <span
        role="img"
        aria-label="Syntax Software Solutions"
        className="block"
        style={{
          ...LOGO_MASK,
          width: inner,
          height: inner,
          backgroundColor: "hsl(221 83% 53%)",
        }}
      />
    </span>
  );
}
