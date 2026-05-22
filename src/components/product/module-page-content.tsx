import Link from "next/link";
import {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
  ArrowRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection, SectionHeader } from "@/components/layout/page-section";
import { ModulePricing } from "@/components/plans/module-pricing";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { comply360Modules } from "@/lib/site-content";
import type { ModuleDetail } from "@/lib/content/modules";

const iconMap: Record<string, LucideIcon> = {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
};

export function ModulePageContent({ module }: { module: ModuleDetail }) {
  const Icon = iconMap[module.icon] ?? FlaskConical;
  const proTier = module.tiers.find((t) => t.tier === "professional");
  const capabilities = proTier?.features ?? [];
  const relatedModules = comply360Modules.filter((m) => m.id !== module.id);

  return (
    <>
      <PageHero
        badge={module.shortName}
        title={module.fullName}
        subtitle={`"${module.tagline}"`}
        description={module.heroSubtitle}
      >
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            asChild
          >
            <Link href="/contact">
              Request a Demo
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
            asChild
          >
            <Link href="#pricing">View Plans & Pricing</Link>
          </Button>
        </div>
      </PageHero>

      <PageSection>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="icon-box-lg">
              <Icon className="size-7" />
            </div>
            <h2 className="mt-6 font-heading text-2xl font-bold">
              What {module.shortName} Does
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {module.description}
            </p>
          </div>

          <div className="card-hover p-8">
            <h3 className="font-heading font-semibold">Key Benefits</h3>
            <div className="mt-6 space-y-5">
              {module.benefits.map((benefit) => (
                <div key={benefit.title}>
                  <h4 className="font-medium">{benefit.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageSection>

      <PageSection variant="muted">
        <SectionHeader
          badge="Capabilities"
          title="Platform Features"
          description={`Core ${module.shortName} capabilities included in the software — plan tiers differ by scale and support level.`}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {capabilities.map((capability) => (
            <div
              key={capability}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-accent" />
              <span className="text-sm text-muted-foreground">{capability}</span>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="font-heading text-lg font-semibold">
              Regulations Covered
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {module.regulations.map((reg) => (
                <li key={reg}>
                  <Badge variant="outline">{reg}</Badge>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold">Use Cases</h3>
            <ul className="mt-4 space-y-2.5">
              {module.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  {useCase}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold">
              Integrations
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {module.integrations.map((integration) => (
                <li key={integration}>
                  <Badge variant="secondary">{integration}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageSection>

      <PageSection variant="muted">
        <ModulePricing module={module} />
      </PageSection>

      <PageSection>
        <SectionHeader
          title="Works With Other COMPLY360 Modules"
          description="Deploy standalone or integrate with the full suite for end-to-end compliance."
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {relatedModules.map((related) => {
            const RelatedIcon = iconMap[related.icon] ?? FlaskConical;
            return (
              <Link
                key={related.id}
                href={`/product/${related.id}`}
                className="group card-hover flex items-center gap-3 p-4"
              >
                <div className="icon-box size-10 shrink-0">
                  <RelatedIcon className="size-4" />
                </div>
                <div>
                  <p className="font-medium group-hover:text-accent">
                    {related.shortName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {related.fullName}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Need all four modules?{" "}
          <Link href="/product/comply360#pricing" className="font-medium text-accent hover:underline">
            View COMPLY360 Suite pricing
          </Link>
        </p>
      </PageSection>
    </>
  );
}
