import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection } from "@/components/layout/page-section";
import { NewsCard } from "@/components/content/news-card";
import { newsItems } from "@/lib/content/news";
import { siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "News",
  description: `Latest product updates, regulatory news, and company announcements from ${siteConfig.name}.`,
};

export default function NewsPage() {
  const sorted = [...newsItems].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <PageShell>
      <PageHero
        badge="News"
        title="Latest Updates"
        description="Product releases, regulatory developments, and company news from A-Z Compliance Services."
      />

      <PageSection>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((item) => (
            <NewsCard key={item.slug} item={item} />
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
