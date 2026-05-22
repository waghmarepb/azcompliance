import type { Metadata } from "next";
import Link from "next/link";
import {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
  ArrowRight,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection, SectionHeader } from "@/components/layout/page-section";
import { SuitePricing } from "@/components/plans/suite-pricing";
import { PlansFaq } from "@/components/plans/plans-faq";
import { TierComparisonTable } from "@/components/plans/tier-comparison";
import { Button } from "@/components/ui/button";
import { comply360Modules, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "COMPLY360 Plans & Pricing",
  description: `Compare COMPLY360 Starter and Professional tiers. Module and suite pricing is on each product page.`,
};

const iconMap: Record<string, LucideIcon> = {
  FlaskConical,
  Globe,
  Gem,
  FileCheck,
};

export default function PlansPage() {
  return (
    <PageShell>
      <PageHero
        badge="Flexible Plans"
        title={`${siteConfig.productName} Plans & Pricing`}
        subtitle={`${siteConfig.tagline} · Starter & Professional tiers`}
        description="Compare tiers here. Full pricing for each module and the COMPLY360 suite is on the product pages."
      >
        <Button
          size="lg"
          variant="outline"
          className="border-white/20 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
          asChild
        >
          <Link href="/product">Explore the Product</Link>
        </Button>
      </PageHero>

      <PageSection>
        <SectionHeader
          badge="Compare Tiers"
          title="Starter vs Professional"
          description="Every module offers two tiers. Professional adds unlimited scale, priority support, and audit-ready reporting."
        />
        <TierComparisonTable />
      </PageSection>

      <PageSection variant="muted">
        <SectionHeader
          badge="Find Pricing"
          title="Pricing on Product Pages"
          description="Starter and Pro plans — with full feature lists — live on each product page."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {comply360Modules.map((module) => {
            const Icon = iconMap[module.icon] ?? FlaskConical;
            return (
              <Link
                key={module.id}
                href={`/product/${module.id}#pricing`}
                className="group card-hover p-5 text-center"
              >
                <div className="icon-box mx-auto size-11">
                  <Icon className="size-5" />
                </div>
                <p className="mt-3 font-heading font-semibold group-hover:text-accent">
                  {module.shortName}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  View {module.shortName} plans
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent">
                  See pricing
                  <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/product/comply360#pricing"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            COMPLY360 Suite bundle pricing
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageSection>

      <PlansFaq />

      <PageSection>
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeader
            title="Not Sure Which Plan Is Right for You?"
            description="Talk to our compliance specialists — we'll map your regulatory obligations to the right modules and build a custom proposal."
            className="mb-8"
          />
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              asChild
            >
              <Link href="/contact">
                Book a Free Consultation
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href={`mailto:${siteConfig.email}`}>
                <Mail className="size-4" />
                {siteConfig.email}
              </Link>
            </Button>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}
