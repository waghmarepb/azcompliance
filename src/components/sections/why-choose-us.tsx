import {
  Award,
  Building2,
  Gem,
  Layers,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/layout/page-section";
import { whyChooseUs } from "@/lib/site-content";

const iconMap: Record<string, LucideIcon> = {
  Award,
  Gem,
  Building2,
  Users,
  Layers,
  Sparkles,
};

export function WhyChooseUs() {
  return (
    <section className="section-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Why AZCS"
          title="Why Choose Us?"
          description="Decades of domain expertise, global partnerships, and a relentless focus on making compliance simple."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon] ?? Award;
            return (
              <div key={item.title} className="card-hover p-6">
                <div className="icon-box size-11">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
