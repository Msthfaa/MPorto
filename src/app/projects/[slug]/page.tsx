import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailClient from "@/components/ProjectDetailClient";
import { t } from "@/data/i18n";
import { getProjectBySlug, projects } from "@/data/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: {
        absolute: "Project Not Found | Msthfaa — Musthofa Agung Distyawan",
      },
      description: "The requested project case study could not be found.",
    };
  }

  const title = t(project.title, "en");
  const summary = t(project.summary, "en");

  return {
    title: {
      absolute: `${title} | Msthfaa — Musthofa Agung Distyawan`,
    },
    description: summary,
    openGraph: {
      title: `${title} — Case Study | Msthfaa — Musthofa Agung Distyawan`,
      description: summary,
      type: "article",
      images: project.hasPreviewImage ? [{ url: project.image }] : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const prevProject =
    projects.length > 1
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  return (
    <ProjectDetailClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
