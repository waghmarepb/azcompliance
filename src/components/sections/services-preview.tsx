import Link from "next/link";
import {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { comply360Modules, siteConfig } from "@/lib/site-content";

const iconMap: Record<string, LucideIcon> = {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
};

export function ServicesPreview() {
  return (
    <section className="section-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            badge="Product"
            title={`The ${siteConfig.productName} Platform`}
            description="Purpose-built modules for every major compliance framework — fully integrated when you need them together."
            centered={false}
            className="mb-0 max-w-2xl"
          />
          <Button variant="outline" asChild>
            <Link href="/product">
              Explore All Modules
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {comply360Modules.map((module) => {
            const Icon = iconMap[module.icon] ?? FlaskConical;
            return (
              <Link
                key={module.id}
                href={`/product/${module.id}`}
                className="group card-hover p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="icon-box size-11 shrink-0 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {module.shortName}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-semibold">
                      {module.fullName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {module.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
