import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { ModulePageContent } from "@/components/product/module-page-content";
import {
  getAllModuleIds,
  getModuleDetail,
} from "@/lib/content/modules";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllModuleIds().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const module = getModuleDetail(slug);
  if (!module) return { title: "Module Not Found" };
  return {
    title: `${module.shortName} — ${module.fullName}`,
    description: module.description,
  };
}

export default async function ModulePage({ params }: Props) {
  const { slug } = await params;
  const module = getModuleDetail(slug);
  if (!module) notFound();

  return (
    <PageShell>
      <ModulePageContent module={module} />
    </PageShell>
  );
}
