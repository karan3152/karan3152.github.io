import type { Metadata } from "next";
import { Fredoka, Plus_Jakarta_Sans, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Karan Rajendiran | Generative AI & Full-Stack Engineer",
  description:
    "Portfolio of Karan Rajendiran — Software Engineer building AI products end to end with Python, FastAPI, Next.js, TypeScript, Gemini agents, RAG, OCR pipelines, and LLM evals.",
  keywords: [
    "Karan Rajendiran",
    "Generative AI Engineer",
    "Full-Stack Engineer",
    "Python",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "Google Gemini",
    "RAG",
    "LLM Evaluation",
  ],
  authors: [{ name: "Karan Rajendiran", url: "https://github.com/karan3152" }],
  openGraph: {
    title: "Karan Rajendiran | Generative AI & Full-Stack Engineer",
    description:
      "Building AI products end to end — Next.js, React, TypeScript, Python, FastAPI, Gemini agents, RAG, OCR pipelines, and LLM-as-judge evals.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan Rajendiran | Generative AI & Full-Stack Engineer",
    description:
      "Building AI products end to end — Next.js, React, TypeScript, Python, FastAPI, Gemini agents, RAG, and LLM evals.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${jakarta.variable} ${jetbrains.variable} ${caveat.variable}`}
    >
      <body className="antialiased bg-[#FAF7F2] text-[#1E1E24] selection:bg-[#FACC15] selection:text-[#1E1E24]">
        {children}
      </body>
    </html>
  );
}
