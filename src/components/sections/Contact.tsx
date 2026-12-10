"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "@/components/AppProviders";
import { SparkleIcon } from "@/components/ui/Decorations";

const EMAIL = "isabellerdrgs.t@gmail.com";
const GITHUB_URL = "https://github.com/isardrgs";
const LINKEDIN_URL = "https://www.linkedin.com/in/isardrgs";

function GitHubIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5C0 17.8 3.44 22.3 8.21 23.89C8.81 24 9.03 23.63 9.03 23.31C9.03 23.02 9.02 22.06 9.01 21.03C5.67 21.75 4.97 19.61 4.97 19.61C4.42 18.22 3.63 17.85 3.63 17.85C2.54 17.11 3.71 17.12 3.71 17.12C4.92 17.21 5.55 18.36 5.55 18.36C6.62 20.2 8.37 19.67 9.06 19.36C9.17 18.58 9.48 18.05 9.82 17.75C7.15 17.45 4.35 16.42 4.35 11.82C4.35 10.51 4.82 9.44 5.59 8.6C5.47 8.3 5.05 7.06 5.71 5.39C5.71 5.39 6.72 5.07 9.01 6.62C9.97 6.35 11 6.22 12.01 6.21C13.02 6.22 14.05 6.35 15.01 6.62C17.3 5.07 18.31 5.39 18.31 5.39C18.97 7.06 18.55 8.3 18.43 8.6C19.2 9.44 19.67 10.51 19.67 11.82C19.67 16.43 16.86 17.44 14.18 17.74C14.61 18.11 15 18.84 15 19.96C15 21.56 14.99 22.85 14.99 23.31C14.99 23.63 15.21 24.01 15.82 23.89C20.58 22.3 24 17.8 24 12.5C24 5.87 18.63 0.5 12 0.5Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452H16.893V14.883C16.893 13.555 16.866 11.846 15.041 11.846C13.188 11.846 12.905 13.291 12.905 14.785V20.452H9.351V9H12.765V10.561H12.811C13.288 9.661 14.448 8.711 16.181 8.711C19.782 8.711 20.448 11.081 20.448 14.166V20.452H20.447ZM5.337 7.433C4.193 7.433 3.274 6.507 3.274 5.368C3.274 4.23 4.194 3.305 5.337 3.305C6.477 3.305 7.401 4.23 7.401 5.368C7.401 6.507 6.476 7.433 5.337 7.433ZM7.119 20.452H3.555V9H7.119V20.452ZM22.225 0H1.771C0.792 0 0 0.774 0 1.729V22.271C0 23.227 0.792 24 1.771 24H22.222C23.2 24 24 23.227 24 22.271V1.729C24 0.774 23.2 0 22.222 0H22.225Z" />
    </svg>
  );
}

export function Contact() {
  const { t, theme, mounted } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const logoSrc =
    mounted && theme === "dark"
      ? `${basePath}/logos/logo-rosa.svg`
      : `${basePath}/logos/logo-vinho.svg`;

  return (
    <>
      <section id="contact" className="py-16 sm:py-24 px-4">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[2rem] bg-vinho dark:bg-[#24101D] text-white p-6 sm:p-10 lg:p-12 overflow-hidden shadow-xl border border-white/10"
          >
            <SparkleIcon
              className="w-9 h-9 absolute top-7 right-7 opacity-80 hidden sm:block"
              color="#C8E64A"
            />

            {/* Header */}
            <div className="max-w-2xl mb-8 sm:mb-10">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-rosa border border-white/15 mb-4">
                <span className="w-2 h-2 rounded-full bg-lima" />
                {t.contact.eyebrow}
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-rosa/90 leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>

            {/* 3 Clear, Large Action Buttons: GitHub, LinkedIn, Email */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Big GitHub Button */}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-3xl bg-[#160811] hover:bg-[#1F0B18] border border-white/15 hover:border-rosa/50 p-6 flex flex-col justify-between min-h-40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-2xl bg-rosa text-vinho flex items-center justify-center">
                    <GitHubIcon className="w-6 h-6" />
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-rosa group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="mt-5">
                  <span className="block font-display font-bold text-xl text-white">
                    {t.contact.githubTitle}
                  </span>
                  <span className="block font-mono text-xs sm:text-sm text-rosa/85 mt-1 break-all">
                    {t.contact.githubSubtitle}
                  </span>
                </div>
              </a>

              {/* Big LinkedIn Button */}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-3xl bg-[#160811] hover:bg-[#1F0B18] border border-white/15 hover:border-lima/60 p-6 flex flex-col justify-between min-h-40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-2xl bg-lima text-[#230D1A] flex items-center justify-center">
                    <LinkedInIcon className="w-6 h-6" />
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-lima group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="mt-5">
                  <span className="block font-display font-bold text-xl text-white">
                    {t.contact.linkedinTitle}
                  </span>
                  <span className="block font-mono text-xs sm:text-sm text-rosa/85 mt-1 break-all">
                    {t.contact.linkedinSubtitle}
                  </span>
                </div>
              </a>

              {/* Big Email Card (Send + 1-Click Copy) */}
              <div className="rounded-3xl bg-lima text-[#230D1A] p-6 flex flex-col justify-between min-h-40">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-12 h-12 rounded-2xl bg-[#230D1A] text-lima flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#230D1A] text-white hover:opacity-90 text-xs font-semibold cursor-pointer transition-opacity"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-lima" />
                        <span>{t.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-5">
                  <span className="block font-display font-bold text-xl">
                    {t.contact.emailTitle}
                  </span>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="block font-mono text-xs sm:text-sm font-semibold underline underline-offset-4 mt-1 break-all hover:opacity-80"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-subtle py-8 px-4 bg-surface/60">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="https://github.com/isardrgs/portfolio-tecnologia"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="Logo Isabelle"
              className="w-6 h-6 object-contain"
            />
            <span className="text-xs sm:text-sm text-ink-muted group-hover:text-vinho dark:group-hover:text-rosa underline-offset-4 group-hover:underline transition-colors">
              {t.footer.madeBy}
            </span>
          </a>

          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-ink-muted">
              © 2026 Isabelle · {t.footer.rights}
            </span>
            <a
              href="#home"
              title={t.footer.backToTop}
              aria-label={t.footer.backToTop}
              className="w-9 h-9 rounded-full border border-border-subtle bg-surface hover:bg-surface-soft flex items-center justify-center text-vinho dark:text-rosa transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
