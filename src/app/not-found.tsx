"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { PixelBuddy } from "@/components/ui/Decorations";

export default function NotFound() {
  const { t } = useApp();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-page bg-dot-grid">
      <PixelBuddy className="w-20 h-20 mb-6" />
      <span className="font-pixel text-sm px-3 py-1 rounded-full bg-rosa text-vinho mb-3">
        404
      </span>
      <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">
        {t.notFound.title}
      </h1>
      <p className="mt-3 text-sm sm:text-base text-ink-muted max-w-md">
        {t.notFound.description}
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-vinho text-white dark:bg-rosa dark:text-vinho font-semibold text-sm hover:opacity-90 transition-opacity"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t.notFound.backHome}</span>
      </Link>
    </main>
  );
}
