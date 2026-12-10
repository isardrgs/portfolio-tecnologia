"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "@/components/AppProviders";
import {
  PixelAsterisk,
  PixelBuddy,
  SparkleIcon,
  StarburstIcon,
} from "@/components/ui/Decorations";

export function Hero() {
  const { t, theme, mounted } = useApp();
  const [petIndex, setPetIndex] = useState(0);
  const [petBouncing, setPetBouncing] = useState(false);

  const handlePetClick = () => {
    setPetIndex((prev) => (prev + 1) % t.hero.petMessages.length);
    setPetBouncing(true);
    setTimeout(() => setPetBouncing(false), 360);
  };

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const logoSrc =
    mounted && theme === "dark"
      ? `${basePath}/logos/logo-rosa.svg`
      : `${basePath}/logos/logo-vinho.svg`;

  return (
    <section
      id="home"
      className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 px-4 overflow-hidden bg-dot-grid"
    >
      {/* Decorative geometric accents */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none hidden lg:block absolute top-20 right-[8%] text-amber-pop opacity-85"
      >
        <StarburstIcon className="w-14 h-14" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden md:block absolute top-32 left-[8%] text-lima"
      >
        <SparkleIcon className="w-7 h-7" />
      </motion.div>

      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden md:block absolute bottom-20 left-[10%] text-rosa"
      >
        <PixelAsterisk className="w-9 h-9" />
      </motion.div>

      <div className="mx-auto max-w-5xl text-center relative z-10">
        {/* Role Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-subtle bg-surface shadow-xs mb-6 max-w-full"
        >
          <span className="w-2 h-2 rounded-full bg-lima shrink-0" />
          <span className="text-xs sm:text-sm font-mono font-medium text-ink-muted truncate">
            {t.hero.badge}
          </span>
        </motion.div>

        {/* Name Showcase (highlighted nicely, proportional above the main headline) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-5"
        >
          <span className="text-lg sm:text-2xl font-medium text-ink-muted">
            {t.hero.greeting}
          </span>
          <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-rosa/80 dark:bg-vinho border border-vinho/15 dark:border-rosa/25 shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt=""
              aria-hidden="true"
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
            />
            <span className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-vinho dark:text-rosa tracking-tight">
              Isabelle
            </span>
          </span>
        </motion.div>

        {/* Main Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.12] text-ink max-w-4xl mx-auto"
        >
          {t.hero.headlineStart}{" "}
          <span className="inline-block px-2.5 sm:px-3 py-0.5 rounded-2xl bg-rosa text-vinho">
            {t.hero.headlineHighlight1}
          </span>
          {t.hero.headlineMiddle}{" "}
          <span className="inline-flex align-middle items-center justify-center w-10 h-8 sm:w-14 sm:h-10 rounded-full bg-amber-pop text-white mx-1 shadow-xs">
            <SparkleIcon className="w-4 h-4 sm:w-5 sm:h-5" color="#FFFFFF" />
          </span>{" "}
          <span className="inline-block px-2.5 sm:px-3 py-0.5 rounded-2xl bg-lima text-[#230D1A]">
            {t.hero.headlineHighlight2}
          </span>
          {t.hero.headlineEnd}
        </motion.h1>

        {/* Professional Summary */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-6 text-sm sm:text-base lg:text-lg text-ink-muted max-w-2xl mx-auto leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-vinho text-white dark:bg-rosa dark:text-vinho font-semibold text-sm sm:text-base shadow-md hover:scale-[1.02] transition-transform"
          >
            <span>{t.hero.ctaPrimary}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="pixel-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface border-2 border-vinho dark:border-rosa text-vinho dark:text-rosa font-semibold text-sm sm:text-base"
          >
            <Mail className="w-4 h-4" />
            <span>{t.hero.ctaSecondary}</span>
          </a>
        </motion.div>

        {/* Cute Clickable Pixel Buddy (Fun visual touch, clean helpful tips) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-10 flex justify-center"
        >
          <button
            type="button"
            onClick={handlePetClick}
            title={t.hero.petTip}
            className="group inline-flex items-center gap-3.5 px-4 py-2.5 rounded-2xl border border-border-subtle bg-surface/90 hover:border-vinho/40 dark:hover:border-rosa/40 shadow-xs transition-all cursor-pointer text-left max-w-md"
          >
            <span
              className={`shrink-0 transition-transform duration-300 ${
                petBouncing ? "-translate-y-2 scale-110" : "group-hover:-translate-y-0.5"
              }`}
            >
              <PixelBuddy className="w-10 h-10" />
            </span>
            <span className="text-xs sm:text-sm font-mono text-ink leading-snug">
              {t.hero.petMessages[petIndex]}
            </span>
          </button>
        </motion.div>

        {/* Scroll Hint */}
        <div className="mt-9 flex justify-center">
          <a
            href="#skills"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-vinho dark:hover:text-rosa transition-colors"
          >
            <span>{t.hero.scrollHint}</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
