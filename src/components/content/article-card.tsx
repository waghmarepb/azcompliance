import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/lib/content/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group card-hover overflow-hidden">
      <div className="flex flex-1 flex-col p-6">
        <Badge variant="secondary" className="mb-3 w-fit text-xs">
          {post.category}
        </Badge>
        <h2 className="font-heading text-xl font-semibold leading-snug group-hover:text-accent">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {post.readTime}
          </span>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent"
        >
          Read article
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

export function ArticleMeta({
  date,
  author,
  readTime,
}: {
  date: string;
  author: string;
  readTime?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <Calendar className="size-4" />
        {new Date(date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </span>
      <span className="flex items-center gap-1.5">
        <User className="size-4" />
        {author}
      </span>
      {readTime && (
        <span className="flex items-center gap-1.5">
          <Clock className="size-4" />
          {readTime}
        </span>
      )}
    </div>
  );
}
