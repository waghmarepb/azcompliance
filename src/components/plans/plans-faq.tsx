import { plansFaq } from "@/lib/site-content";
import { SectionHeader } from "@/components/layout/page-section";

export function PlansFaq() {
  return (
    <section className="section-muted py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Frequently Asked Questions"
          description="Everything you need to know about COMPLY360 plans."
        />

        <div className="space-y-4">
          {plansFaq.map((item) => (
            <details
              key={item.question}
              className="group card-hover overflow-hidden"
            >
              <summary className="cursor-pointer list-none px-6 py-4 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-accent transition-transform group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <div className="border-t border-border px-6 pb-4 pt-2 text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
