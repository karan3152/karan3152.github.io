"use client";

import React from "react";
import { Award, BookOpen, Sparkles, ArrowDown, FileDown, Code2, ExternalLink } from "lucide-react";
import SketchUnderline from "@/components/SketchUnderline";
import { LottieSpark } from "@/components/LottieDoodles";
import ConnectStudioExplorer from "@/components/ConnectStudioExplorer";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

const skillGroups = [
  {
    category: "GenAI",
    color: "#FF6B4A",
    items: [
      "Google Gemini (google-genai)",
      "LLM Agents",
      "Structured JSON Outputs",
      "RAG & Chunking",
      "Prompt Engineering",
      "LLM-as-Judge Evals",
      "LangChain",
      "MinerU OCR",
    ],
  },
  {
    category: "Frontend",
    color: "#3B82F6",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Plate.js",
      "Radix UI",
      "Ant Design",
      "Zustand",
      "TanStack Query",
      "Mind-Elixir",
      "pptxgenjs",
    ],
  },
  {
    category: "Backend & Data",
    color: "#4ADE80",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "Pydantic",
      "Node.js",
      "Background Job Queues",
      "MS SQL Server (Stored Procs)",
      "PostgreSQL",
      "SQLite",
      "MongoDB",
      "AWS S3",
    ],
  },
];

const certifications = [
  "IBM Artificial Intelligence Analyst",
  "Career Essentials in Generative AI (Microsoft & LinkedIn)",
  "IBM Cloud Application Developer",
  "IBM Big Data Engineer",
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Sketchbook Navbar */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-sm border-b-2 border-[#1E1E24]">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-bold text-xl">
            <LottieSpark className="w-8 h-8" />
            <span>Karan.dev</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 font-semibold text-sm">
            <a href="#journey" className="hover:text-[#FF6B4A] transition-colors">
              Journey
            </a>
            <a href="#connect-studio" className="hover:text-[#FF6B4A] transition-colors">
              Connect Studio
            </a>
            <a href="#projects" className="hover:text-[#FF6B4A] transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-[#FF6B4A] transition-colors">
              Skills
            </a>
            <a
              href="/Karan_Rajendiran_Resume.pdf"
              download="Karan_Rajendiran_Resume.pdf"
              className="hover:text-[#FF6B4A] transition-colors flex items-center gap-1"
            >
              <FileDown className="w-4 h-4" />
              Resume
            </a>
            <a href="#contact" className="sketch-btn bg-[#FACC15] px-4 py-1.5 text-[#1E1E24]">
              Say Hi!
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-5 py-10 space-y-24">
        {/* HERO SECTION */}
        <section className="grid lg:grid-cols-2 gap-8 items-center pt-4">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border-2 border-[#1E1E24] rounded-full shadow-[3px_3px_0px_#1E1E24] text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-[#FF6B4A]" />
              <span>Generative AI & Full-Stack Engineer</span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Hi, I&apos;m{" "}
                <span className="relative inline-block">
                  Karan Rajendiran
                  <SketchUnderline color="#FF6B4A" className="mt-1" />
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#1E1E24]/85 leading-relaxed max-w-xl">
              I build AI products end to end —{" "}
              <span className="font-semibold">Next.js, React, TypeScript, Python & FastAPI</span>,
              with Gemini agents, RAG, OCR document pipelines, background job queues, and LLM evals
              on MS SQL Server & AWS S3.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#connect-studio"
                className="sketch-btn bg-[#FF6B4A] text-white px-5 py-3 font-bold flex items-center gap-2"
              >
                Explore Connect Studio
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="/Karan_Rajendiran_Resume.pdf"
                download="Karan_Rajendiran_Resume.pdf"
                className="sketch-btn bg-[#FACC15] text-[#1E1E24] px-5 py-3 font-bold flex items-center gap-2"
              >
                <FileDown className="w-4 h-4" />
                Resume (PDF)
              </a>
              <a
                href="https://github.com/karan3152"
                target="_blank"
                rel="noreferrer"
                className="sketch-btn bg-white text-[#1E1E24] px-5 py-3 font-bold flex items-center gap-2"
              >
                <Code2 className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>

          <div className="sketch-card bg-[#FFFDF9] p-4 relative overflow-hidden flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[380px] aspect-square rounded-2xl border-[3px] border-[#1E1E24] overflow-hidden shadow-[6px_6px_0px_#1E1E24] bg-[#FAF7F2]">
              <img
                src="/karan-profile.jpg"
                alt="Karan Rajendiran"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="mt-3 font-hand text-lg text-[#1E1E24]/80">
              Karan Rajendiran — GenAI &amp; Full-Stack Engineer
            </span>
          </div>
        </section>

        {/* JOURNEY / COMIC TIMELINE */}
        <section id="journey" className="space-y-8">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold">The 3-Month Leap</h2>
            <span className="font-hand text-xl text-[#FF6B4A] font-bold">
              @ Pragmatiq Systems Group
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="sketch-card p-6 bg-[#FEF9C3]">
              <span className="font-mono-code text-xs font-bold px-2.5 py-1 bg-white border-2 border-[#1E1E24] rounded-md">
                Sep 2025 – Nov 2025
              </span>
              <h3 className="text-2xl font-bold mt-3">Software Engineering Intern</h3>
              <p className="text-sm sm:text-base mt-2 leading-relaxed">
                Built Python AI modules and Next.js screens for{" "}
                <strong>TIME&apos;S Institution</strong> (AI translation, tagging &amp; replication
                platform) and applied prompt engineering &amp; early agentic workflows in a live
                client setting.
              </p>
            </div>

            <div className="sketch-card p-6 bg-[#DBEAFE]">
              <span className="font-mono-code text-xs font-bold px-2.5 py-1 bg-white border-2 border-[#1E1E24] rounded-md">
                Dec 2025 – Present
              </span>
              <h3 className="text-2xl font-bold mt-3">Associate Engineer</h3>
              <p className="text-sm sm:text-base mt-2 leading-relaxed">
                Promoted in three months. Built most of <strong>Connect Studio</strong> — an
                end-to-end AI course-authoring platform for colleges covering OCR, Gemini agents,
                RAG, job queues, and LLM-as-judge evals.
              </p>
            </div>
          </div>
        </section>

        {/* CONNECT STUDIO EXPLORER */}
        <section id="connect-studio">
          <ConnectStudioExplorer />
        </section>

        {/* MORE LINKEDIN PROJECTS */}
        <ProjectsSection />

        {/* PUBLICATION & EDUCATION CLIPPINGS */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="sticky-note p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-bold text-lg mb-2">
                <BookOpen className="w-5 h-5" />
                <span>Published Research (Dec 2023)</span>
              </div>
              <h3 className="text-xl font-bold mb-1">
                Automating PDF Interaction Using LangChain
              </h3>
              <p className="text-sm text-[#1E1E24]/80 mb-4">
                Published in <em>Journal of Propulsion Technology</em>, Vol. 44, No. 6.
              </p>
            </div>
            <a
              href="https://www.propulsiontechjournal.com/index.php/journal/article/view/4807"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4 hover:text-[#FF6B4A]"
            >
              Read Paper
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="sketch-card p-6 bg-white">
            <div className="flex items-center gap-2 font-bold text-lg mb-2">
              <Award className="w-5 h-5 text-[#3B82F6]" />
              <span>Education &amp; Certifications</span>
            </div>
            <p className="font-bold">
              Dr. M.G.R. Educational and Research Institute
            </p>
            <p className="text-sm text-[#1E1E24]/80 mb-3">
              B.Tech, CSE (AI and Data Science) • 2020 – 2024 • CGPA 8.33
            </p>
            <div className="flex flex-wrap gap-1.5">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="text-xs px-2.5 py-1 bg-[#FAF7F2] border border-[#1E1E24] rounded-full"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS STICKER WALL */}
        <section id="skills" className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">
            The Sticker Wall <span className="font-hand text-2xl text-[#3B82F6]">(Tech Stack)</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div key={group.category} className="sketch-card p-6 bg-white">
                <h3
                  className="text-xl font-bold mb-4 inline-block px-3 py-1 border-2 border-[#1E1E24] rounded-lg"
                  style={{ backgroundColor: group.color, color: "#1E1E24" }}
                >
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs sm:text-sm font-medium px-3 py-1.5 bg-[#FAF7F2] border-2 border-[#1E1E24] rounded-xl hover:-translate-y-0.5 transition-transform"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <ContactSection />
      </main>

      <footer className="text-center py-6 font-hand text-lg text-[#1E1E24]/70">
        Sketched &amp; built with Next.js, Three.js, Anime.js &amp; Lottie • Karan Rajendiran
      </footer>
    </div>
  );
}
