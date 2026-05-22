import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PageSectionProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "muted" | "primary";
  id?: string;
};

export function PageSection({
  children,
  className,
  variant = "default",
  id,
}: PageSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-28",
        variant === "muted" && "section-muted",
        variant === "primary" && "bg-primary text-primary-foreground",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

type SectionHeaderProps = {
  badge?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
};

export function SectionHeader({
  badge,
  title,
  description,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        centered && "mx-auto max-w-2xl text-center",
        "mb-12 sm:mb-14",
        className,
      )}
    >
      {badge && (
        <Badge variant="secondary" className="mb-4">
          {badge}
        </Badge>
      )}
      <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
