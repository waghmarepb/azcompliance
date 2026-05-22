import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection, SectionHeader } from "@/components/layout/page-section";
import { ContactSection } from "@/components/sections/contact-section";
import { siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} — reach our team in Canada, India, Netherlands, or Philippines.`,
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        badge="Contact"
        title="Get in Touch"
        description="Ready to simplify your product compliance? We're here to help — reach out and our team will respond promptly."
      />

      <ContactSection />

      <PageSection variant="muted">
        <SectionHeader
          title="Our Global Offices"
          description="Local support across four regions for global supply chain compliance."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.locations.map((location) => (
            <div
              key={location}
              className="card-hover flex items-center gap-3 p-5"
            >
              <MapPin className="size-5 shrink-0 text-accent" />
              <span className="text-sm font-medium">{location}</span>
            </div>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
