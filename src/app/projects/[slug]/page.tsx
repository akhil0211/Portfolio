import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, site } from "@/data/portfolio";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";
import { Footer } from "@/components/layout/Footer";

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.tagline,
    alternates: { canonical: `/projects/${c.slug}` },
    openGraph: { title: c.title, description: c.tagline, url: `${site.url}/projects/${c.slug}`, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = caseStudies.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const next = caseStudies[(i + 1) % caseStudies.length];
  return (
    <>
      <CaseStudyView study={caseStudies[i]} index={i} next={next} />
      <Footer />
    </>
  );
}
