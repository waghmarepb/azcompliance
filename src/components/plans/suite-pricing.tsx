import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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
import { suitePlans } from "@/lib/site-content";

export function SuitePricing() {
  return (
    <section id="pricing" className="scroll-mt-24">
      <SectionHeader
        badge="Best Value"
        title="COMPLY360 Suite Bundles"
        description="Bundle all four modules — Basic or Pro — with shared infrastructure and the best available discount."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {suitePlans.map((plan) => (
          <Card
            key={plan.id}
            className={
              plan.highlighted
                ? "relative border-accent/40 shadow-xl shadow-accent/10"
                : ""
            }
          >
            {plan.bestValue && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-accent text-accent-foreground">
                  Best Value
                </Badge>
              </div>
            )}
            <CardHeader>
              <Badge variant="outline" className="mb-2 w-fit text-xs">
                {plan.subtitle}
              </Badge>
              <CardTitle className="font-heading text-2xl">{plan.name}</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                {plan.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <p className="text-sm font-medium">Contact Us for Pricing</p>
                <p className="text-xs text-muted-foreground">
                  {plan.pricingNote}
                </p>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium">Includes</p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {plan.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="size-4 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                size="lg"
                asChild
              >
                <Link href="/contact">
                  {plan.cta}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted-foreground">
        Save more with COMPLY360 Pro vs. purchasing all four modules
        individually · Annual billing available for additional savings ·
        Enterprise plans available on request
      </p>
    </section>
  );
}
