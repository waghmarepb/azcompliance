import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero badge="Legal" title="Terms & Conditions" compact />

      <PageSection>
        <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
          <p>
            By accessing and using the A-Z Compliance Services website and
            COMPLY360 platform, you agree to the following terms and conditions.
          </p>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Services
          </h2>
          <p>
            AZCS provides product regulatory compliance software, consulting,
            testing coordination, document processing, and related services.
            Specific deliverables and terms are defined in individual service
            agreements.
          </p>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Intellectual Property
          </h2>
          <p>
            All content on this website — including text, graphics, logos, and
            software — is the property of A-Z Compliance Services unless
            otherwise stated.
          </p>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Contact
          </h2>
          <p>
            For questions about these terms, contact us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-accent underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <Button variant="outline" asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </PageSection>
    </PageShell>
  );
}
