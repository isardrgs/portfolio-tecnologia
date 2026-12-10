"use client";

import React from "react";
import { motion } from "motion/react";
import { useApp } from "@/components/AppProviders";
import { coreSkills } from "@/data/skills";
import { TechIcon } from "@/components/ui/TechIcons";

export function Skills() {
  const { language, t } = useApp();

  return (
    <section id="skills" className="py-16 sm:py-22 px-4">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-surface-soft text-vinho dark:text-rosa border border-border-subtle mb-3">
            {t.skills.eyebrow}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
            {t.skills.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-ink-muted">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Unified Responsive Grid: Highlighted Tech Icon + Name + Type */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {coreSkills.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.025 }}
              whileHover={{ y: -5 }}
              className="group rounded-3xl border border-border-subtle bg-surface p-5 flex flex-col items-center justify-center text-center gap-3 shadow-xs hover:shadow-md hover:border-vinho/35 dark:hover:border-rosa/35 transition-all"
            >
              <div
                className="w-15 h-15 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: skill.bgColor,
                  color: skill.textColor,
                }}
              >
                <TechIcon id={skill.id} className="w-8 h-8" />
              </div>

              <div>
                <span className="block font-display font-bold text-sm sm:text-base text-ink tracking-tight">
                  {skill.name}
                </span>
                <span className="block font-mono text-[11px] text-ink-muted mt-0.5">
                  {skill.kind[language]}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
