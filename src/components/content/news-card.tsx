import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { NewsItem } from "@/lib/content/news";

const typeColors: Record<NewsItem["type"], string> = {
  Product: "bg-accent/10 text-accent",
  Regulatory: "bg-primary/10 text-primary",
  Company: "bg-muted text-muted-foreground",
};

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group card-hover overflow-hidden">
      <div className="flex flex-1 flex-col p-6">
        <Badge className={`mb-3 w-fit text-xs ${typeColors[item.type]}`}>
          {item.type}
        </Badge>
        <h2 className="font-heading text-xl font-semibold leading-snug group-hover:text-accent">
          <Link href={`/news/${item.slug}`}>{item.title}</Link>
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {item.excerpt}
        </p>
        <div className="mt-5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="size-3.5" />
          {new Date(item.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
        <Link
          href={`/news/${item.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent"
        >
          Read more
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
