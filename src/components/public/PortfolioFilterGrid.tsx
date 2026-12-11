"use client";

import { useState } from "react";
import { StaggerCard, StaggerGrid } from "@/components/motion/MotionPrimitives";
import { ExternalLink } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  projectUrl: string | null;
  clientName: string | null;
  category: { id: string; name: string; slug: string };
}

export default function PortfolioFilterGrid({
  projects,
  categories,
}: {
  projects: ProjectItem[];
  categories: Array<{ id: string; name: string; slug: string }>;
}) {
  const [selected, setSelected] = useState("all");

  const filtered =
    selected === "all"
      ? projects
      : projects.filter((p) => p.category.slug === selected);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setSelected("all")}
          className={`rounded-full px-5 py-2 text-xs font-bold transition cursor-pointer ${
            selected === "all"
              ? "bg-[#06a3da] text-white shadow-sm"
              : "bg-white border border-slate-200 text-slate-700 hover:border-[#06a3da]"
          }`}
        >
          All Projects
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelected(c.slug)}
            className={`rounded-full px-5 py-2 text-xs font-bold transition cursor-pointer ${
              selected === c.slug
                ? "bg-[#06a3da] text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 hover:border-[#06a3da]"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <StaggerGrid
        key={selected}
        animateOnMount
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filtered.map((project) => {
          const hasExternalUrl = Boolean(
            project.projectUrl && project.projectUrl !== "/portfolio" && project.projectUrl.startsWith("http")
          );
          return (
            <StaggerCard
              key={project.id}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col justify-between"
            >
              <div>
                {hasExternalUrl && project.projectUrl ? (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block aspect-[16/10] overflow-hidden bg-slate-100"
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </a>
                ) : (
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-5 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                    {project.category.name}
                  </span>
                  <h2 className="text-lg font-bold text-[#091e3e] group-hover:text-[#06a3da] transition">
                    {hasExternalUrl && project.projectUrl ? (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h2>
                  <p className="text-sm text-slate-600">{project.summary}</p>
                </div>
              </div>
              {project.projectUrl && project.projectUrl !== "/portfolio" && (
                <div className="px-5 pb-5">
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#06a3da] hover:underline"
                  >
                    Visit Project <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </StaggerCard>
          );
        })}
      </StaggerGrid>
    </div>
  );
}
