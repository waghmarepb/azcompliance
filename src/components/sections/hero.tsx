import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-content";

export function Hero() {
  return (
    <PageHero
      badge={`${siteConfig.productName} · ${siteConfig.tagline}`}
      title={
        <>
          We Are On A Mission To{" "}
          <span className="text-accent">Simplify</span> Product Regulatory
          Compliance
        </>
      }
      description={siteConfig.description}
    >
      <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
          <Link href="/product">
            Explore COMPLY360
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-white/20 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
          asChild
        >
          <Link href="/contact">Book a Consultation</Link>
        </Button>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-primary-foreground/70">
        {[
          "CRA360 · CBAM360 · MDD360 · DOC360",
          "Starter & Professional tiers",
          "One suite, total confidence",
        ].map((item) => (
          <span key={item} className="flex items-center gap-2">
            <CheckCircle2 className="size-4 text-accent" />
            {item}
          </span>
        ))}
      </div>
    </PageHero>
  );
}
