import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProductPlansCtaProps = {
  className?: string;
};

export function ProductPlansCta({ className }: ProductPlansCtaProps) {
  return (
    <div
      className={`rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 to-primary/5 p-8 sm:p-10 ${className ?? ""}`}
    >
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-accent">Suite Pricing</p>
          <h3 className="mt-1 font-heading text-xl font-bold sm:text-2xl">
            Need the full COMPLY360 suite?
          </h3>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Bundle all four modules with shared portal and unified reporting.
            Individual module plans are on each product page.
          </p>
        </div>
        <Button
          size="lg"
          className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90"
          asChild
        >
          <Link href="/product/comply360#pricing">
            View Suite Pricing
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
