import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageSection } from "@/components/layout/page-section";
import { ArticleMeta } from "@/components/content/article-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAllBlogSlugs, getBlogPost } from "@/lib/content/blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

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
            <Link href="/blog">
              <ArrowLeft className="size-4" />
              Back to Blog
            </Link>
          </Button>
          <Badge className="mb-4 border-white/10 bg-white/10 text-primary-foreground">
            {post.category}
          </Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-6 text-primary-foreground/70">
            <ArticleMeta
              date={post.date}
              author={post.author}
              readTime={post.readTime}
            />
          </div>
        </div>
      </section>

      <PageSection>
        <div className="mx-auto max-w-3xl space-y-6">
          {post.content.map((paragraph) => (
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
