"use client";

import { Mail, Phone } from "lucide-react";
import { SectionHeader } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-content";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              badge="Contact Us"
              title="Let's Simplify Your Compliance"
              description="Thank you for visiting our website. Your feedback is valuable to us — we'd love to hear your thoughts and answer any questions you may have."
              centered={false}
              className="mb-0"
            />

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="icon-box size-10">
                  <Phone className="size-4" />
                </span>
                <span className="font-medium">{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="icon-box size-10">
                  <Mail className="size-4" />
                </span>
                <span className="font-medium">{siteConfig.email}</span>
              </a>
            </div>
          </div>

          <form
            className="card-hover p-6 shadow-sm sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <Input id="name" placeholder="Your name" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <label htmlFor="company" className="text-sm font-medium">
                Company
              </label>
              <Input id="company" placeholder="Your company" />
            </div>
            <div className="mt-4 space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                placeholder="Tell us about your compliance needs..."
                rows={5}
                required
              />
            </div>
            <Button
              type="submit"
              className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90"
              size="lg"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
