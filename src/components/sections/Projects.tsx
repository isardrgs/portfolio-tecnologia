"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Eye, Info, Pin } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "@/components/AppProviders";
import { PinnedProject, pinnedProjects } from "@/data/projects";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { ProjectPreviewModal } from "@/components/ui/ProjectPreviewModal";

export function Projects() {
  const { language, t } = useApp();
  const [selectedLang, setSelectedLang] = useState<string>("ALL");
  const [activeProject, setActiveProject] = useState<PinnedProject | null>(
    null
  );

  const filterLanguages = useMemo(() => {
    const langs = Array.from(
      new Set(pinnedProjects.map((p) => p.primaryLanguage))
    );
    return ["ALL", ...langs];
  }, []);

  const visibleProjects =
    selectedLang === "ALL"
      ? pinnedProjects
      : pinnedProjects.filter((p) => p.primaryLanguage === selectedLang);

  return (
    <section id="projects" className="py-16 sm:py-24 px-4">
      <div className="mx-auto max-w-6xl">
        {/* Header & Language Filter (Heuristic #7) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-surface-soft text-vinho dark:text-rosa border border-border-subtle mb-3">
              <Pin className="w-3.5 h-3.5" />
              {t.projects.eyebrow}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink tracking-tight">
              {t.projects.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-ink-muted max-w-2xl">
              {t.projects.subtitle}
            </p>
            <div className="mt-4 inline-flex items-start sm:items-center gap-2 px-3.5 py-2 rounded-2xl bg-surface-soft border border-border-subtle text-xs sm:text-sm text-ink-muted">
              <Info className="w-4 h-4 text-vinho dark:text-rosa shrink-0 mt-0.5 sm:mt-0" />
              <span>{t.projects.illustrativeNotice}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterLanguages.map((lang) => {
              const active = selectedLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLang(lang)}
                  aria-pressed={active}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono transition-all cursor-pointer ${
                    active
                      ? "bg-vinho text-white dark:bg-rosa dark:text-vinho font-semibold"
                      : "bg-surface border border-border-subtle text-ink-muted hover:text-ink"
                  }`}
                >
                  {lang === "ALL" ? t.projects.filterAll : lang}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Project Cards (Ref 2 Ruang Edit structure + Preview at bottom) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group rounded-3xl border border-border-subtle bg-surface p-5 flex flex-col justify-between shadow-xs hover:shadow-lg hover:border-vinho/35 dark:hover:border-rosa/35 transition-all"
            >
              <div>
                {/* Card Top Row: Title + Circular Arrow Button */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="inline-block text-[11px] font-mono text-ink-muted mb-1">
                      {t.projects.pinnedBadge} · {project.primaryLanguage}
                    </span>
                    <h3 className="font-display font-bold text-xl text-ink">
                      {project.title[language]}
                    </h3>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t.projects.codeBtn}
                    aria-label={`${project.title[language]} — ${t.projects.codeBtn}`}
                    className="w-10 h-10 rounded-full bg-surface-soft group-hover:bg-vinho group-hover:text-white dark:group-hover:bg-rosa dark:group-hover:text-vinho text-vinho dark:text-rosa flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>

                {/* Short Description */}
                <p className="text-sm text-ink-muted leading-relaxed mb-4">
                  {project.shortDescription[language]}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-surface-soft text-vinho dark:text-rosa border border-border-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Visual Preview Area */}
              <div className="mt-auto">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative w-full text-left rounded-2xl overflow-hidden cursor-pointer group/preview block"
                  aria-label={`${t.projects.previewBtn}: ${project.title[language]}`}
                >
                  <ProjectPreview kind={project.id} />
                  <div className="absolute inset-0 bg-vinho/0 group-hover/preview:bg-vinho/45 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover/preview:opacity-100 translate-y-2 group-hover/preview:translate-y-0 transition-all inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-vinho font-semibold text-xs shadow-md">
                      <Eye className="w-3.5 h-3.5" />
                      {t.projects.previewBtn}
                    </span>
                  </div>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expanded Preview Modal */}
      <ProjectPreviewModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
