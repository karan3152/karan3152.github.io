"use client";

import React, { useState, useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { X, ArrowUpRight, Sparkles, Layers, Cpu, Bot, Code2, ExternalLink } from "lucide-react";

type Category = "All" | "Generative AI" | "Full-Stack" | "Automation";

interface Project {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  badge: string;
  badgeColor: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
}

const projects: Project[] = [
  {
    id: "connect-studio",
    title: "Connect Studio — AI Course-Authoring Platform",
    category: "Generative AI",
    badge: "Production • Pragmatiq Systems",
    badgeColor: "#FF6B4A",
    summary:
      "End-to-end AI course-authoring platform for colleges covering MinerU OCR ingestion, Gemini agents, RAG, SQL job queues, and LLM-as-judge evals.",
    problem:
      "College faculty spend weeks turning raw syllabi, textbooks, and question papers into structured lecture notes, slide decks, mind maps, and assessments.",
    solution:
      "Built the full-stack Next.js + FastAPI platform with MinerU OCR extraction, Gemini structured outputs, content-hash RAG, an MS SQL Server job queue with S3 rollback, and live LLM-as-judge evaluations.",
    highlights: [
      "Staging and inline review workflow promoting approved assets to AWS S3 & MS SQL Server with version history (v1, v2)",
      "Lecture notes agent (Plate.js + SVG diagrams), 16:9 Presentation Studio (pptxgenjs), Mind-Elixir maps & schema-validated quizzes",
      "MS SQL job queue with atomic claims, worker leases/heartbeats, retries, and full DB + S3 rollback on failure",
      "Live render-contract + Gemini LLM-as-judge evals (0–100 score) and per-job Token Hub",
    ],
    stack: ["Next.js", "Python", "FastAPI", "Google Gemini", "MS SQL Server", "AWS S3"],
    externalUrl: "#connect-studio",
    externalLabel: "Inspect Modules Above",
  },
  {
    id: "times-rtt",
    title: "TIME'S Institution — AI RTT Platform",
    category: "Full-Stack",
    badge: "Client Project • Pragmatiq Systems",
    badgeColor: "#3B82F6",
    summary:
      "AI-powered Real-Time Translation, Tagging, and Replication (RTT) platform built for a live educational client during internship.",
    problem:
      "Educational teams needed to translate, tag, and replicate large volumes of curriculum content dynamically across formats.",
    solution:
      "Built Python AI processing modules and Next.js frontend screens using prompt engineering and early agentic workflows in production client sprints.",
    highlights: [
      "Delivered Python AI modules and Next.js UI screens in a live client environment",
      "Applied prompt engineering and agentic workflows to automate content tagging and replication",
      "Led directly to full-time promotion to Associate Engineer after 3 months",
    ],
    stack: ["Python", "Next.js", "React", "LLMs", "Prompt Engineering"],
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp Automation Tool",
    category: "Automation",
    badge: "Open Source • HR Talent Solutions",
    badgeColor: "#4ADE80",
    summary:
      "Automated bulk personalized WhatsApp messaging & attachment delivery from Excel sheets, cutting manual outreach by 40%.",
    problem:
      "Recruiters and HR teams spent hours manually sending personalized messages, PDFs, and images to candidates one by one.",
    solution:
      "Built a Python + Flask + Selenium (undetected-chromedriver) automation pipeline that reads Excel contacts, renders template placeholders, and tracks failed deliveries.",
    highlights: [
      "40% reduction in manual communication effort",
      "Automated PDF & image attachment dispatch",
      "Separate Excel error-log generation for failed attempts",
      "CLI utilities for file backup, reset & QR session handling",
    ],
    stack: ["Python", "Flask", "Selenium", "Excel Automation", "REST APIs"],
    githubUrl: "https://github.com/karan3152/Whatsapp-Automation-For-Bulk-message-with-attachment",
  },
  {
    id: "pdf-langchain",
    title: "Automating PDF Interaction Using LangChain",
    category: "Generative AI",
    badge: "Published Research • Dec 2023",
    badgeColor: "#FACC15",
    summary:
      "ML & NLP-driven PDF automation system improving document classification accuracy by 25% and workflow efficiency by 40%.",
    problem:
      "Traditional PDF workflows required heavy manual reading, extraction, and classification across large technical documents.",
    solution:
      "Integrated LangChain with NLP, OCR, and supervised ML models to automate document parsing, contextual Q&A, and classification.",
    highlights: [
      "+25% improvement in document classification accuracy",
      "+30% boost in text recognition & contextual understanding",
      "+40% overall workflow efficiency gain",
      "Published in Journal of Propulsion Technology, Vol. 44, No. 6",
    ],
    stack: ["LangChain", "Python", "NLP", "Machine Learning", "OCR"],
    externalUrl: "https://www.propulsiontechjournal.com/index.php/journal/article/view/4807",
    externalLabel: "Read Published Paper",
  },
];

const categories: Category[] = ["All", "Generative AI", "Full-Stack", "Automation"];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".project-card-anim");
    animate(cards, {
      translateY: [24, 0],
      opacity: [0, 1],
      scale: [0.96, 1],
      delay: stagger(70),
      duration: 420,
      ease: "outBack",
    });
  }, [selectedCategory]);

  useEffect(() => {
    if (!activeProject || !modalRef.current) return;
    animate(modalRef.current, {
      scale: [0.92, 1],
      opacity: [0, 1],
      duration: 280,
      ease: "outBack",
    });
  }, [activeProject]);

  const getCategoryIcon = (cat: Project["category"]) => {
    if (cat === "Generative AI") return <Sparkles className="w-4 h-4" />;
    if (cat === "Full-Stack") return <Layers className="w-4 h-4" />;
    return <Bot className="w-4 h-4" />;
  };

  return (
    <section id="projects" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Projects &amp; Case Studies
          </h2>
          <p className="font-hand text-xl text-[#1E1E24]/75 mt-1">
            Click any card to inspect architecture, problem &amp; impact
          </p>
        </div>

        {/* Dynamic Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`sketch-btn px-4 py-2 text-sm font-bold cursor-pointer ${
                  isActive
                    ? "bg-[#1E1E24] text-[#FACC15]"
                    : "bg-white text-[#1E1E24]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Project Grid */}
      <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <div
            key={project.id}
            onClick={() => setActiveProject(project)}
            className="project-card-anim sketch-card p-6 bg-white flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className="font-mono-code text-[11px] font-bold px-2.5 py-1 border-2 border-[#1E1E24] rounded-md"
                  style={{ backgroundColor: project.badgeColor }}
                >
                  {project.badge}
                </span>
                <span className="p-1.5 rounded-lg border-2 border-[#1E1E24] bg-[#FAF7F2] group-hover:bg-[#FACC15] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <h3 className="text-xl font-bold leading-snug group-hover:text-[#FF6B4A] transition-colors">
                {project.title}
              </h3>

              <p className="text-sm text-[#1E1E24]/80 mt-2.5 leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t-2 border-dashed border-[#1E1E24]/20">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-code text-[11px] px-2.5 py-0.5 bg-[#FAF7F2] border border-[#1E1E24] rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#1E1E24]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="sketch-card bg-[#FFFDF9] max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative"
          >
            <button
              onClick={() => setActiveProject(null)}
              className="sketch-btn bg-[#FAF7F2] p-2 absolute top-5 right-5 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span
                className="font-mono-code text-xs font-bold px-3 py-1 border-2 border-[#1E1E24] rounded-md"
                style={{ backgroundColor: activeProject.badgeColor }}
              >
                {activeProject.badge}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 bg-white border-2 border-[#1E1E24] rounded-full">
                {getCategoryIcon(activeProject.category)}
                {activeProject.category}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              {activeProject.title}
            </h3>

            <div className="space-y-4 text-sm sm:text-base">
              <div className="p-4 rounded-xl border-2 border-[#1E1E24] bg-white">
                <h4 className="font-bold text-[#FF6B4A] flex items-center gap-1.5 mb-1">
                  <Cpu className="w-4 h-4" /> Problem
                </h4>
                <p className="text-[#1E1E24]/85">{activeProject.problem}</p>
              </div>

              <div className="p-4 rounded-xl border-2 border-[#1E1E24] bg-white">
                <h4 className="font-bold text-[#3B82F6] flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-4 h-4" /> Architecture &amp; Solution
                </h4>
                <p className="text-[#1E1E24]/85">{activeProject.solution}</p>
              </div>

              <div>
                <h4 className="font-bold mb-2">Key Highlights</h4>
                <ul className="space-y-1.5">
                  {activeProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 w-2 h-2 rounded-full bg-[#1E1E24] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <h4 className="font-bold mb-2">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code text-xs px-3 py-1 bg-[#FACC15]/40 border-2 border-[#1E1E24] rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(activeProject.githubUrl || activeProject.externalUrl) && (
                <div className="pt-3 flex flex-wrap gap-3">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="sketch-btn bg-[#1E1E24] text-white px-4 py-2 text-sm font-bold inline-flex items-center gap-2"
                    >
                      <Code2 className="w-4 h-4" />
                      View Source on GitHub
                    </a>
                  )}
                  {activeProject.externalUrl && (
                    <a
                      href={activeProject.externalUrl}
                      target={activeProject.externalUrl.startsWith("#") ? undefined : "_blank"}
                      rel={activeProject.externalUrl.startsWith("#") ? undefined : "noreferrer"}
                      onClick={() => {
                        if (activeProject.externalUrl?.startsWith("#")) {
                          setActiveProject(null);
                        }
                      }}
                      className="sketch-btn bg-[#FACC15] text-[#1E1E24] px-4 py-2 text-sm font-bold inline-flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {activeProject.externalLabel || "View Project"}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
