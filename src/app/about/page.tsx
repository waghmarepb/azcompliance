import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection, SectionHeader } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Process } from "@/components/sections/process";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Stats } from "@/components/sections/stats";
import { siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — our mission to simplify product regulatory compliance for MSMEs and OEMs worldwide.`,
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        badge="About Us"
        title="Simplifying Compliance for Every Supply Chain Tier"
        description={siteConfig.motto}
      />

      <PageSection>
        <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
          <p>
            From micro, small and medium (MSME) industries up to OEM and EMS
            companies, managing product compliance has been like a visit to
            unfamiliar jurisdiction — with fear of unknown laws and regulations
            that may unpredictably impact business.
          </p>
          <p>
            A-Z Compliance Services (AZCS) was founded to change that. We built{" "}
            <strong className="text-foreground">COMPLY360</strong> — a modular
            compliance platform that gives organizations the confidence to face
            product compliance challenges head-on, with expert guidance and
            technology that scales with your needs.
          </p>
          <p>
            Start with a single module like CRA360 for chemical regulations, or
            deploy the full COMPLY360 suite across chemical, carbon, minerals,
            and document compliance. Starter and Professional tiers fit every
            team size — and if none of our standard plans fit, we&apos;ll build a
            custom Enterprise solution.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Our Mission",
              text: "Make product regulatory compliance accessible, understandable, and manageable for every company — regardless of size.",
            },
            {
              title: "Our Product",
              text: "COMPLY360 — four integrated modules (CRA360, CBAM360, MDD360, DOC360) that cover chemical, carbon, minerals, and document compliance.",
            },
            {
              title: "Our Reach",
              text: "Offices in Canada, India, Netherlands, and Philippines — serving clients across global supply chains.",
            },
          ].map((item) => (
            <div key={item.title} className="card-hover p-6">
              <h3 className="font-heading text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
            <Link href="/contact">
              Get in Touch
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </PageSection>

      <Process />
      <WhyChooseUs />
      <Stats />
    </PageShell>
  );
}
