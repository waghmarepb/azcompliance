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

export function PlansPreview() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={siteConfig.productName}
          title="Compliance Software for Manufacturers"
          description="Four modules covering chemical, carbon, minerals, and document compliance — explore what each does, then compare plans."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {comply360Modules.map((module) => {
            const Icon = iconMap[module.icon] ?? FlaskConical;
            return (
              <Link
                key={module.id}
                href={`/product/${module.id}`}
                className="group card-hover p-6"
              >
                <div className="icon-box size-11 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">
                  {module.shortName}
                </h3>
                <p className="mt-1 text-xs font-medium text-accent">
                  {module.tagline}
                </p>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {module.description}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            asChild
          >
            <Link href="/product">
              Explore the Platform
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/product/comply360#pricing">
              View Suite Pricing
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
