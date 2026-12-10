"use client";

import React from "react";
import { BrainCircuit, Code2, Palette } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "@/components/AppProviders";
import { PixelDivider } from "@/components/ui/Decorations";

const PILLAR_ICONS = [Code2, BrainCircuit];
const PILLAR_COLORS = [
  "bg-[#F3C8DC] text-[#4B1535]",
  "bg-[#C8E64A] text-[#230D1A]",
];

export function About() {
  const { t } = useApp();

  return (
    <section id="about" className="relative">
      {/* Stepped Pixel Transition (Ref 3) */}
      <PixelDivider
        topColor="fill-page"
        bottomColor="fill-vinho dark:fill-[#24101D]"
        accentColor="fill-rosa dark:fill-lima"
      />

      {/* Main Areas of Focus (Solid Editorial Block) */}
      <div className="bg-vinho dark:bg-[#24101D] text-white py-16 sm:py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-rosa border border-white/15 mb-3">
                {t.about.eyebrow}
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white max-w-2xl">
                {t.about.title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-rosa/90 max-w-md leading-relaxed">
              {t.about.lead}
            </p>
          </div>

          {/* 2 Balanced Main Engineering & Data/AI Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="rounded-3xl bg-[#180A13] border border-white/10 p-6 sm:p-7 flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-2xl ${PILLAR_COLORS[idx]} flex items-center justify-center mb-5`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-rosa"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle Secondary Curiosity Block (Design & Bellique — out of main focus) */}
      <div className="py-10 sm:py-12 px-4 bg-page">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-border-subtle bg-surface/75 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-10 h-10 rounded-2xl bg-surface-soft border border-border-subtle text-vinho dark:text-rosa flex items-center justify-center shrink-0 mt-0.5">
                <Palette className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1">
                  {t.about.curiosityLabel}
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg text-ink">
                  {t.about.curiosityTitle}
                </h3>
                <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                  {t.about.curiosityText}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 md:justify-end shrink-0">
              {t.about.curiosityTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-surface-soft text-ink-muted border border-border-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
