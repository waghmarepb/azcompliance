import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/layout/page-hero";
import { PageSection } from "@/components/layout/page-section";
import { BlogCard } from "@/components/content/article-card";
import { blogPosts } from "@/lib/content/blog";
import { siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Blog",
  description: `Compliance insights, guides, and updates from the ${siteConfig.name} team.`,
};

export default function BlogPage() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <PageShell>
      <PageHero
        badge="Blog"
        title="Compliance Insights"
        description="Practical guides and expert perspectives on chemical, carbon, minerals, and document compliance."
      />

      <PageSection>
        <div className="grid gap-8 sm:grid-cols-2">
          {sorted.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
