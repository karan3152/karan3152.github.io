"use client";

import React, { useState, useEffect, useRef } from "react";
import { animate } from "animejs";
import { FileText, Presentation, BookOpen, Cpu } from "lucide-react";

const modules = [
  {
    id: "ocr",
    title: "AI Docs & OCR",
    icon: FileText,
    color: "#FF6B4A",
    tagline: "PDFs → Markdown → Structured JSON",
    bullets: [
      "Pre-validates uploaded PDFs and converts them to Markdown using MinerU OCR.",
      "Uses Gemini structured (JSON) outputs to extract syllabi, question papers, and academic calendars.",
      "Built staging, inline review/editing, and approval workflows promoting content to AWS S3 & MS SQL Server with version history (v1, v2…).",
    ],
    tags: ["MinerU OCR", "Gemini JSON", "AWS S3", "MS SQL Server"],
  },
  {
    id: "studio",
    title: "Notes & Slides Studio",
    icon: Presentation,
    color: "#3B82F6",
    tagline: "Topic-aligned Notes & 16:9 PPTX Export",
    bullets: [
      "Lecture Notes Agent: Gemini agent writing topic-level notes aligned to course objectives, with generated SVG figures, edited in Plate.js.",
      "AI Presentation Studio: Outline-to-slides generation with slide editor, themes, infographics, 16:9 preview, present mode, and PPTX export (pptxgenjs).",
      "Contributed to the shared sanitised, layout-checked, cached SVG diagram generator.",
    ],
    tags: ["Plate.js", "pptxgenjs", "SVG Generator", "Gemini Agents"],
  },
  {
    id: "rag",
    title: "RAG, Quizzes & Books",
    icon: BookOpen,
    color: "#4ADE80",
    tagline: "Content-Hash RAG & Book Workbench",
    bullets: [
      "Mind Maps & Quizzes: Mind-Elixir maps from PDFs/notes + quiz agent for MCQ, multi-select, and short-answer with schema validation.",
      "RAG Context: Indexed syllabus sheets & reference books once (keyed by content hash), sending topic-matched chunks with direct-context fallback.",
      "Syllabus Book Library & Book Workbench: Google-grounded Gemini search for free copies, SSRF-safe downloads, EPUB/PDF/image extraction, and Q&A.",
    ],
    tags: ["RAG", "Mind-Elixir", "Google Grounding", "SSRF Checks"],
  },
  {
    id: "infra",
    title: "Job Queue & LLM Evals",
    icon: Cpu,
    color: "#A855F7",
    tagline: "Atomic Claims, Rollbacks & 0–100 Judge",
    bullets: [
      "Background Job Queue: MS SQL Server queue with atomic claims, worker leases/heartbeats, exponential retries, stale-job requeue, and full S3 + DB rollback.",
      "LLM Evaluation: Live evals with render-contract checks + Gemini LLM-as-judge (per-field verdicts, 0–100 score) and step traces.",
      "AI Settings & Token Hub: Per-user, per-tool AI provider/model selection and input/output/RAG token tracking per job.",
    ],
    tags: ["MS SQL Queue", "LLM-as-Judge", "Token Hub", "FastAPI"],
  },
];

export default function ConnectStudioExplorer() {
  const [activeId, setActiveId] = useState("ocr");
  const panelRef = useRef<HTMLDivElement>(null);
  const active = modules.find((m) => m.id === activeId) ?? modules[0];

  useEffect(() => {
    if (!panelRef.current) return;
    animate(panelRef.current, {
      scale: [0.97, 1],
      opacity: [0.6, 1],
      duration: 320,
      ease: "outBack",
    });
  }, [activeId]);

  return (
    <div className="sketch-card p-6 sm:p-8 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider bg-[#FACC15] border-2 border-[#1E1E24] rounded-full mb-2">
            Flagship Project
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold">
            Connect Studio — AI Course-Authoring Platform
          </h3>
        </div>
        <span className="font-hand text-lg text-[#1E1E24]/80">
          Next.js • Python • FastAPI • Gemini • MSSQL • S3
        </span>
      </div>

      {/* Interactive Sketch Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {modules.map((mod) => {
          const Icon = mod.icon;
          const isActive = mod.id === activeId;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveId(mod.id)}
              className={`sketch-btn px-4 py-3 text-left flex items-center gap-2.5 font-semibold text-sm sm:text-base cursor-pointer ${
                isActive ? "bg-[#1E1E24] text-white" : "bg-[#FAF7F2] text-[#1E1E24]"
              }`}
            >
              <Icon
                className="w-5 h-5 shrink-0"
                style={{ color: isActive ? "#FACC15" : mod.color }}
              />
              <span className="truncate">{mod.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Module Blueprint */}
      <div
        ref={panelRef}
        className="border-2 border-dashed border-[#1E1E24] rounded-2xl p-5 sm:p-6 bg-[#FAF7F2]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h4 className="text-xl font-bold flex items-center gap-2">
            <span
              className="w-3.5 h-3.5 rounded-full border-2 border-[#1E1E24] inline-block"
              style={{ backgroundColor: active.color }}
            />
            {active.title}
          </h4>
          <span className="font-hand text-lg font-semibold text-[#1E1E24]/80">
            {active.tagline}
          </span>
        </div>

        <ul className="space-y-2.5 mb-5">
          {active.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-[#1E1E24] shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {active.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-code text-xs px-3 py-1 bg-white border-2 border-[#1E1E24] rounded-full shadow-[2px_2px_0px_#1E1E24]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
