import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center px-4 text-center">
      <BrandLogo size={64} className="mb-6" />
      <p className="text-sm font-medium uppercase tracking-[0.14em] text-primary">404</p>
      <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-muted-foreground max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  );
}
