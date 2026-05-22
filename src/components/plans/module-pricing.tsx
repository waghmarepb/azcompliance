import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Comply360Module, PlanTier } from "@/lib/site-content";

function TierCard({ tier }: { tier: PlanTier }) {
  return (
    <Card
      className={
        tier.highlighted
          ? "relative flex flex-col border-accent/40 shadow-lg shadow-accent/10"
          : "flex flex-col"
      }
    >
      {tier.highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-accent text-accent-foreground">Most Popular</Badge>
        </div>
      )}
      <CardHeader>
        <Badge variant="outline" className="mb-2 w-fit text-xs">
          {tier.tierLabel}
        </Badge>
        <CardTitle className="font-heading text-xl">{tier.name}</CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          {tier.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-5">
        <div>
          <p className="text-sm font-medium">Contact Us for Pricing</p>
          <p className="text-xs text-muted-foreground">{tier.pricingNote}</p>
        </div>
        <ul className="space-y-2.5">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          className={
            tier.highlighted
              ? "w-full bg-accent text-accent-foreground hover:bg-accent/90"
              : "w-full"
          }
          variant={tier.highlighted ? "default" : "outline"}
          asChild
        >
          <Link href="/contact">
            {tier.cta}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export function ModulePricing({ module }: { module: Comply360Module }) {
  return (
    <section id="pricing" className="scroll-mt-24">
      <SectionHeader
        badge="Pricing"
        title={`${module.shortName} Plans`}
        description={`Starter and Professional tiers for ${module.fullName}. Contact us for a tailored quote.`}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {module.tiers.map((tier) => (
          <TierCard key={tier.id} tier={tier} />
        ))}
      </div>
    </section>
  );
}
