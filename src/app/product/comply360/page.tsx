import type { Metadata } from "next";
import Link from "next/link";
import {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection, SectionHeader } from "@/components/layout/page-section";
import { SuitePricing } from "@/components/plans/suite-pricing";
import { Button } from "@/components/ui/button";
import {
  comply360Modules,
  platformFeatures,
  suiteIntegrationFlow,
  siteConfig,
} from "@/lib/site-content";

export const metadata: Metadata = {
  title: "COMPLY360 Suite",
  description: `The complete ${siteConfig.productName} platform — all four modules integrated with suite bundle pricing.`,
};

const moduleIcons: Record<string, LucideIcon> = {
  cra360: FlaskConical,
  cbam360: Globe,
  mdd360: Gem,
  doc360: FileCheck,
};

export default function Comply360SuitePage() {
  return (
    <PageShell>
      <PageHero
        badge="Full Platform"
        title="COMPLY360 Suite"
        subtitle='"One Suite. Every Regulation. Total Confidence."'
        description="The complete compliance software platform — CRA360, CBAM360, MDD360, and DOC360 working together with a shared supplier portal, unified dashboard, and automatic data sync."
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
            <Link href="#pricing">View Suite Pricing</Link>
          </Button>
        </div>
      </PageHero>

      <PageSection>
        <SectionHeader
          title="Four Modules. One Platform."
          description="Each module handles a compliance domain. Together they cover your entire product regulatory program."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {comply360Modules.map((module) => {
            const Icon = moduleIcons[module.id] ?? FlaskConical;
            return (
              <Link
                key={module.id}
                href={`/product/${module.id}`}
                className="group card-hover p-5 text-center"
              >
                <div className="icon-box mx-auto size-11">
                  <Icon className="size-5" />
                </div>
                <p className="mt-3 font-heading font-semibold group-hover:text-accent">
                  {module.shortName}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {module.fullName}
                </p>
              </Link>
            );
          })}
        </div>
      </PageSection>

      <PageSection variant="muted">
        <SectionHeader
          badge="Integration"
          title="How the Suite Connects"
          description="Data flows automatically between modules — no re-entry, no silos."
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

      <PageSection>
        <SectionHeader
          title="Suite-Wide Platform Features"
          description="Available when you deploy the full COMPLY360 suite."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {platformFeatures.map((feature) => (
            <div key={feature.title} className="card-hover p-6">
              <h3 className="font-heading font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection variant="muted">
        <SuitePricing />
      </PageSection>
    </PageShell>
  );
}
