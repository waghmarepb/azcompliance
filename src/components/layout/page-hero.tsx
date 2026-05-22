import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  compact?: boolean;
  children?: React.ReactNode;
};

export function PageHero({
  badge,
  title,
  subtitle,
  description,
  centered = true,
  compact = false,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="hero-gradient absolute inset-0" />
      <div className="absolute -right-32 top-1/2 size-[500px] -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -left-32 bottom-0 size-[400px] rounded-full bg-accent/5 blur-3xl" />

      <div
        className={cn(
          "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          compact ? "py-16 sm:py-20" : "py-20 sm:py-28 lg:py-32",
        )}
      >
        <div className={cn(centered && "mx-auto max-w-3xl text-center")}>
          {badge && (
            <Badge
              variant="secondary"
              className="mb-4 border border-white/10 bg-white/10 text-primary-foreground backdrop-blur-sm"
            >
              {badge}
            </Badge>
          )}
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-lg font-medium text-accent">{subtitle}</p>
          )}
          {description && (
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
              {description}
            </p>
          )}
          {children && (
            <div className={cn("mt-8", centered && "flex flex-col items-center")}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
