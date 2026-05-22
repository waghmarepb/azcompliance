import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero badge="Legal" title="Privacy Policy" compact />

      <PageSection>
        <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
          <p>
            A-Z Compliance Services (&ldquo;AZCS&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;) respects your privacy. This policy describes how
            we collect, use, and protect information when you visit our website
            or use our COMPLY360 platform and services.
          </p>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Information We Collect
          </h2>
          <p>
            We may collect information you provide directly — such as your name,
            email address, company name, and message content when you contact us
            through our website forms or use the COMPLY360 platform.
          </p>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            How We Use Information
          </h2>
          <p>
            We use collected information to respond to inquiries, provide
            compliance services, improve our platform, and communicate with you
            about our offerings.
          </p>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Contact
          </h2>
          <p>
            For privacy-related questions, contact us at{" "}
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
