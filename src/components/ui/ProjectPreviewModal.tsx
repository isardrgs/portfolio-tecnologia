"use client";

import React, { useEffect } from "react";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PinnedProject } from "@/data/projects";
import { useApp } from "@/components/AppProviders";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectPreviewModalProps {
  project: PinnedProject | null;
  onClose: () => void;
}

export function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  const { language, t } = useApp();

  // Heuristic #3: User control & freedom (Esc closes modal)
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border-subtle bg-surface shadow-2xl p-5 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block font-mono text-xs px-2.5 py-0.5 rounded-full bg-surface-soft text-vinho dark:text-rosa border border-border-subtle mb-2">
                  isardrgs/{project.repoName}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-2xl text-ink"
                >
                  {project.title[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                title={t.projects.modal.close}
                aria-label={t.projects.modal.close}
                className="w-10 h-10 rounded-full border border-border-subtle bg-surface-soft hover:bg-rosa/50 dark:hover:bg-vinho flex items-center justify-center text-ink shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Expanded Visual Preview */}
            <div className="mb-2">
              <ProjectPreview kind={project.id} expanded />
            </div>
            <p className="text-xs text-ink-muted mb-5 font-mono">
              {t.projects.modal.interactiveNote}
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-ink leading-relaxed mb-5">
              {project.fullDescription[language]}
            </p>

            {/* Highlights */}
            <ul className="space-y-2 mb-6">
              {project.highlights[language].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-muted"
                >
                  <CheckCircle2 className="w-4 h-4 text-vinho dark:text-lima shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tech Stack & Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border-subtle">
              <div>
                <span className="block text-xs font-mono text-ink-muted mb-2">
                  {t.projects.modal.techStack}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-surface-soft text-vinho dark:text-rosa border border-border-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-vinho text-white dark:bg-rosa dark:text-vinho font-semibold text-sm hover:opacity-90 transition-opacity shrink-0"
              >
                <span>{t.projects.modal.openGithub}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
