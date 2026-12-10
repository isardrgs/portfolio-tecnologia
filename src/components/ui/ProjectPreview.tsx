"use client";

import React from "react";
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  Flame,
  Gauge,
  Layout,
  Sparkles,
  Zap,
} from "lucide-react";
import { ProjectPreviewKind } from "@/data/projects";

interface ProjectPreviewProps {
  kind: ProjectPreviewKind;
  expanded?: boolean;
}

/**
 * Pure HTML/CSS/SVG visual UI previews for each of Isabelle's 6 pinned GitHub repos.
 * Zero AI-generated images!
 */
export function ProjectPreview({ kind, expanded = false }: ProjectPreviewProps) {
  const heightClass = expanded ? "h-72 sm:h-80" : "h-44";

  switch (kind) {
    case "portfolio-nextjs":
      return (
        <div
          className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-gradient-to-br from-[#4B1535] via-[#2A0B1E] to-[#120910] p-4 flex flex-col justify-between text-white border border-white/10`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F3C8DC]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#C8E64A]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFAE42]" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-[#F3C8DC]">
              PT · EN · ES
            </span>
          </div>

          <div className="my-2 text-center">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#F3C8DC] text-[#4B1535] font-display font-bold text-xs mb-1.5">
              Isabelle
            </span>
            <p className="font-display font-bold text-sm sm:text-base leading-tight">
              Next.js + React + TypeScript
            </p>
          </div>

          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            {["Tailwind CSS", "Motion", "Dark/Light"].map((pill) => (
              <span
                key={pill}
                className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#C8E64A] text-[#230D1A] font-bold"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      );

    case "estudix":
      return (
        <div
          className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-gradient-to-br from-[#7C5CFC] via-[#5E3FD6] to-[#3B1E7A] p-4 flex items-center justify-center`}
        >
          {/* Stylized Mobile App Frame */}
          <div className="w-44 sm:w-52 rounded-[1.4rem] bg-[#161224] border-2 border-white/25 p-3 shadow-xl text-white">
            <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-2.5" />
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-display font-bold tracking-wide text-[#F3C8DC]">
                Estudix
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-[#C8E64A] text-[#161224] font-bold">
                Flutter
              </span>
            </div>
            <div className="rounded-xl bg-white/10 p-2 mb-2">
              <div className="flex justify-between text-[9px] text-white/75 mb-1">
                <span>Meta Diária</span>
                <span className="text-[#C8E64A] font-bold">78%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#F3C8DC] to-[#C8E64A]" />
              </div>
            </div>
            <div className="space-y-1.5">
              {["Estruturas de Dados", "IA & Machine Learning", "Cálculo II"].map(
                (task, idx) => (
                  <div
                    key={task}
                    className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-1 text-[9px]"
                  >
                    <CheckCircle2
                      className={`w-3 h-3 shrink-0 ${
                        idx < 2 ? "text-[#C8E64A]" : "text-white/40"
                      }`}
                    />
                    <span className="truncate">{task}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      );

    case "f1":
      return (
        <div
          className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-[#110B10] border border-white/10 p-4 flex flex-col justify-between text-white`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-[#FF3B5C]" />
              <span className="font-mono text-xs font-bold tracking-wider uppercase">
                F1 Telemetry
              </span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FF3B5C]/20 text-[#FF6B81] border border-[#FF3B5C]/40">
              PYTHON DATA
            </span>
          </div>

          {/* Lap Telemetry Bars */}
          <div className="grid grid-cols-5 gap-2 items-end h-20 sm:h-24 my-2 px-1">
            {[
              { label: "VER", h: "92%", color: "bg-[#38BDF8]" },
              { label: "LEC", h: "84%", color: "bg-[#FF3B5C]" },
              { label: "HAM", h: "78%", color: "bg-[#C8E64A]" },
              { label: "NOR", h: "88%", color: "bg-[#FFAE42]" },
              { label: "PIA", h: "74%", color: "bg-[#F3C8DC]" },
            ].map((bar) => (
              <div key={bar.label} className="flex flex-col items-center gap-1 h-full justify-end">
                <div
                  className={`w-full rounded-t-md ${bar.color} transition-all`}
                  style={{ height: bar.h }}
                />
                <span className="font-mono text-[9px] text-white/70">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-white/65 border-t border-white/10 pt-2">
            <span>FASTEST LAP · 1:18.421</span>
            <span className="text-[#C8E64A]">S1 ● S2 ● S3 ●</span>
          </div>
        </div>
      );

    case "poketcg":
      return (
        <div
          className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFAE42] via-[#FF7A59] to-[#4B1535] p-4 flex items-center justify-center gap-3`}
        >
          {/* Mini Collectible Cards */}
          {[
            {
              name: "Pikachu",
              hp: "70 HP",
              bg: "from-[#FEF08A] to-[#FACC15]",
              icon: Zap,
              rot: "-rotate-6",
            },
            {
              name: "Charizard",
              hp: "180 HP",
              bg: "from-[#FCA5A5] to-[#EF4444]",
              icon: Flame,
              rot: "rotate-2 scale-105 z-10",
            },
            {
              name: "Mew",
              hp: "90 HP",
              bg: "from-[#F3C8DC] to-[#C084FC]",
              icon: Sparkles,
              rot: "rotate-6",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.name}
                className={`w-24 sm:w-28 rounded-xl bg-gradient-to-b ${card.bg} p-2 border-2 border-white shadow-lg text-[#230D1A] ${card.rot}`}
              >
                <div className="flex items-center justify-between text-[9px] font-bold mb-1">
                  <span className="truncate">{card.name}</span>
                  <span className="font-mono">{card.hp}</span>
                </div>
                <div className="h-12 sm:h-16 rounded-lg bg-white/60 flex items-center justify-center mb-1.5">
                  <Icon className="w-6 h-6 text-[#4B1535]" />
                </div>
                <div className="h-1.5 w-3/4 rounded bg-[#230D1A]/20 mb-1" />
                <div className="h-1.5 w-1/2 rounded bg-[#230D1A]/15" />
              </div>
            );
          })}
        </div>
      );

    case "portfolio-design":
      return (
        <div
          className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-[#FDF0F6] border border-[#EED8E3] p-3.5 flex flex-col justify-between text-[#4B1535]`}
        >
          {/* Browser Chrome */}
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B81]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFAE42]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#C8E64A]" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#4B1535]/10">
              design.html
            </span>
          </div>

          <div className="grid grid-cols-12 gap-2 my-2 flex-1">
            <div className="col-span-7 rounded-xl bg-[#4B1535] text-[#F3C8DC] p-3 flex flex-col justify-between">
              <Layout className="w-4 h-4 text-[#C8E64A]" />
              <div>
                <p className="font-display font-bold text-xs sm:text-sm leading-tight">
                  Editorial & Visual Identity
                </p>
                <p className="text-[9px] text-[#F3C8DC]/75 mt-0.5">
                  HTML + CSS Grid
                </p>
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-xl bg-[#F3C8DC] p-2 flex items-center justify-center font-display font-bold text-xs text-[#4B1535]">
                Aa Bb
              </div>
              <div className="flex-1 rounded-xl bg-[#C8E64A] p-2 flex items-center justify-center font-mono text-[10px] font-bold text-[#230D1A]">
                #4B1535
              </div>
            </div>
          </div>
        </div>
      );

    case "biblioteca":
      return (
        <div
          className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-gradient-to-br from-[#4B1535] to-[#26091B] p-4 flex flex-col justify-between text-[#FAF2F6]`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#F3C8DC]" />
              <span className="font-display text-xs font-bold">
                Biblioteca Virtual
              </span>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-[#F3C8DC]">
              Acervo
            </span>
          </div>

          {/* Book Shelves Mockup */}
          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { title: "Algoritmos", color: "bg-[#F3C8DC] text-[#4B1535]" },
              { title: "Eng. Soft.", color: "bg-[#C8E64A] text-[#230D1A]" },
              { title: "Banco Dados", color: "bg-[#FFAE42] text-[#230D1A]" },
            ].map((book) => (
              <div
                key={book.title}
                className={`rounded-xl ${book.color} p-2.5 h-20 sm:h-24 flex flex-col justify-between shadow-md`}
              >
                <span className="w-4 h-1 rounded-full bg-current opacity-40" />
                <span className="font-display font-bold text-[10px] leading-tight">
                  {book.title}
                </span>
              </div>
            ))}
          </div>

          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-2/3 bg-[#F3C8DC] rounded-full" />
          </div>
        </div>
      );

    case "calculadora-laje":
      return (
        <div
          className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-[#1D2412] border border-[#C8E64A]/30 p-4 flex flex-col justify-between text-white`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-[#C8E64A]" />
              <span className="font-display text-xs font-bold">
                Calculadora de Laje
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#C8E64A]">m² / m³</span>
          </div>

          <div className="grid grid-cols-2 gap-2 my-2">
            <div className="rounded-xl bg-white/10 p-2.5">
              <span className="block text-[9px] font-mono text-white/60">
                ÁREA TOTAL
              </span>
              <span className="font-display font-bold text-lg text-[#C8E64A]">
                48.0 m²
              </span>
            </div>
            <div className="rounded-xl bg-white/10 p-2.5">
              <span className="block text-[9px] font-mono text-white/60">
                CONCRETO
              </span>
              <span className="font-display font-bold text-lg text-[#F3C8DC]">
                5.76 m³
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#C8E64A] text-[#1D2412] px-3 py-1.5 font-mono text-[10px] font-bold">
            <span>L: 8m × C: 6m × H: 12cm</span>
            <span>OK ✓</span>
          </div>
        </div>
      );
  }
}
