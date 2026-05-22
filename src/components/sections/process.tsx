import { SectionHeader } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { processSteps } from "@/lib/site-content";

export function Process() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Methodology"
          title="How Do We Simplify Compliance?"
          description="A proven four-step approach that turns regulatory complexity into clear, manageable outcomes."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <div key={step.step} className="group relative">
              {index < processSteps.length - 1 && (
                <div className="absolute left-[calc(50%+2rem)] top-10 hidden h-px w-[calc(100%-4rem)] bg-accent/20 lg:block" />
              )}
              <div className="card-hover p-6">
                <span className="font-heading text-4xl font-bold text-accent/30 transition-colors group-hover:text-accent/60">
                  {step.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
