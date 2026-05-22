import type { Metadata } from "next";
import Link from "next/link";
import {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
  ArrowRight,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection, SectionHeader } from "@/components/layout/page-section";
import { ProductPlansCta } from "@/components/product/product-plans-cta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  comply360Modules,
  platformFeatures,
  suiteIntegrationFlow,
  siteConfig,
} from "@/lib/site-content";

export const metadata: Metadata = {
  title: "COMPLY360 Product",
  description: `Explore the ${siteConfig.productName} platform — CRA360, CBAM360, MDD360, and DOC360 compliance modules.`,
};

const iconMap: Record<string, LucideIcon> = {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
};

export default function ProductPage() {
  return (
    <PageShell>
      <PageHero
        badge={siteConfig.productName}
        title="Complete Compliance 360"
        subtitle={siteConfig.tagline}
        description="Compliance software for manufacturers — four integrated modules that cover chemical, carbon, minerals, and document compliance from a single platform."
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
            <Link href="/product/comply360#pricing">View Suite Pricing</Link>
          </Button>
        </div>
      </PageHero>

      <PageSection>
        <SectionHeader
          badge="Platform"
          title="Built for Manufacturing Compliance Teams"
          description="COMPLY360 is compliance software — not consulting. Automate data collection, screening, and reporting so your team focuses on decisions, not spreadsheets."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {platformFeatures.map((feature) => (
            <div key={feature.title} className="card-hover p-6">
              <h3 className="font-heading font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection variant="muted">
        <SectionHeader
          badge="Modules"
          title="Four Compliance Pillars"
          description="Each module solves a distinct compliance challenge. Deploy one or combine all four in the COMPLY360 suite."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {comply360Modules.map((module) => {
            const Icon = iconMap[module.icon] ?? FlaskConical;
            return (
              <Link
                key={module.id}
                href={`/product/${module.id}`}
                className="group card-hover p-8"
              >
                <div className="flex items-start gap-5">
                  <div className="icon-box-lg transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="size-7" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {module.shortName}
                    </p>
                    <h2 className="mt-1 font-heading text-xl font-bold">
                      {module.fullName}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">
                      &ldquo;{module.tagline}&rdquo;
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {module.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                      Explore {module.shortName}
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeader
          badge="How It Works"
          title="From Documents to Compliance Status"
          description="COMPLY360 connects your supply chain data into a single compliance workflow."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {suiteIntegrationFlow.map((step) => (
            <div key={step.step} className="card-hover p-6">
              <span className="font-heading text-3xl font-bold text-accent/40">
                {step.step}
              </span>
              <h3 className="mt-3 font-heading font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection variant="muted">
        <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 to-primary/5 p-8 sm:p-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="icon-box-lg">
                <Layers className="size-7" />
              </div>
              <div>
                <Badge className="mb-2 bg-accent text-accent-foreground">
                  Full Platform
                </Badge>
                <h2 className="font-heading text-2xl font-bold">
                  COMPLY360 Suite
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  All four modules integrated — shared portal, unified reporting,
                  cross-module sync.
                </p>
              </div>
            </div>
            <Button size="lg" variant="outline" asChild>
              <Link href="/product/comply360">
                How the Suite Works
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <ProductPlansCta />
      </PageSection>
    </PageShell>
  );
}
