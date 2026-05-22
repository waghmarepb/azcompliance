import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAllNewsSlugs, getNewsItem } from "@/lib/content/news";
import type { NewsItem } from "@/lib/content/news";

type Props = { params: Promise<{ slug: string }> };

const typeColors: Record<NewsItem["type"], string> = {
  Product: "border-white/10 bg-accent/20 text-accent",
  Regulatory: "border-white/10 bg-white/10 text-primary-foreground",
  Company: "border-white/10 bg-white/10 text-primary-foreground",
};

export async function generateStaticParams() {
  return getAllNewsSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) return { title: "News Not Found" };
  return {
    title: item.title,
    description: item.excerpt,
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) notFound();

  return (
    <PageShell>
      <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-20">
        <div className="hero-gradient absolute inset-0" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            size="sm"
            className="mb-6 -ml-2 text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground"
            asChild
          >
            <Link href="/news">
              <ArrowLeft className="size-4" />
              Back to News
            </Link>
          </Button>
          <Badge className={`mb-4 ${typeColors[item.type]}`}>{item.type}</Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {item.title}
          </h1>
          <div className="mt-6 flex items-center gap-1.5 text-sm text-primary-foreground/70">
            <Calendar className="size-4" />
            {new Date(item.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
      </section>

      <PageSection>
        <div className="mx-auto max-w-3xl space-y-6">
          {item.content.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="text-muted-foreground leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
