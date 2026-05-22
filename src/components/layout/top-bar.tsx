import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-content";

export function TopBar() {
  return (
    <div className="hidden border-b border-border/60 bg-muted/50 sm:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs text-muted-foreground sm:px-6 lg:px-8">
        <p>Are you ready to simplify product compliance?</p>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Mail className="size-3.5" />
            {siteConfig.email}
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Phone className="size-3.5" />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
