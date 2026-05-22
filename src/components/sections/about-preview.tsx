import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";

export function AboutPreview() {
  return (
    <section className="section-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              badge="About Us"
              title="Confidence to Face Compliance Challenges"
              description="From MSME industries up to OEM and EMS companies, managing product compliance has often felt like navigating unknown regulations that unpredictably impact business."
              centered={false}
              className="mb-0"
            />
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We built COMPLY360 to give you that confidence — modular plans
              from Starter to Professional, or the full suite — so you can focus
              on building great products, not deciphering regulations.
            </p>
            <Button
              className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90"
              asChild
            >
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 to-primary/5 blur-2xl" />
            <div className="relative card-hover p-8">
              <blockquote className="text-lg font-medium leading-relaxed">
                &ldquo;One Suite. Every Regulation. Total Confidence.&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  AZ
                </div>
                <div>
                  <p className="font-semibold">A-Z Compliance Services</p>
                  <p className="text-sm text-muted-foreground">
                    Trusted compliance software partner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
