"use client";

import React, { useState, useRef } from "react";
import { animate } from "animejs";
import { Mail, ExternalLink, MapPin, Send, Copy, Check, Sparkles, Code2, FileDown } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const planeRef = useRef<HTMLDivElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("karanr3152@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (planeRef.current) {
      animate(planeRef.current, {
        translateX: [0, 36, 0],
        translateY: [0, -24, 0],
        rotate: [0, -15, 0],
        duration: 600,
        ease: "outBack",
      });
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:karanr3152@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section
      id="contact"
      className="sketch-card p-6 sm:p-10 bg-[#FFFDF9] relative overflow-hidden"
    >
      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        {/* Left: Direct Info & Availability */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#4ADE80] border-2 border-[#1E1E24] rounded-full text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#1E1E24] animate-pulse" />
              Open to GenAI &amp; Full-Stack Roles
            </div>

            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-2xl border-2 border-[#1E1E24] bg-[#FF6B4A] text-white shadow-[3px_3px_0px_#1E1E24] shrink-0">
                <Sparkles className="w-6 h-6" />
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Let&apos;s Build Something!
              </h2>
            </div>

            <p className="text-[#1E1E24]/80 text-base leading-relaxed max-w-md">
              Have an AI product, full-stack role, or collaboration in mind? Send a
              paper plane or reach out directly.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-sm sm:text-base font-medium">
              <span className="p-2 rounded-xl border-2 border-[#1E1E24] bg-[#FACC15]">
                <MapPin className="w-4 h-4 text-[#1E1E24]" />
              </span>
              <span>Secunderabad, Hyderabad, India</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="sketch-btn bg-[#FACC15] text-[#1E1E24] px-4 py-2.5 text-sm font-bold flex items-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied Email!" : "karanr3152@gmail.com"}
              </button>

              <a
                href="https://linkedin.com/in/karanr3152"
                target="_blank"
                rel="noreferrer"
                className="sketch-btn bg-[#3B82F6] text-white px-4 py-2.5 text-sm font-bold flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                LinkedIn
              </a>

              <a
                href="https://github.com/karan3152"
                target="_blank"
                rel="noreferrer"
                className="sketch-btn bg-[#1E1E24] text-white px-4 py-2.5 text-sm font-bold flex items-center gap-2"
              >
                <Code2 className="w-4 h-4" />
                GitHub
              </a>

              <a
                href="/Karan_Rajendiran_Resume.pdf"
                download="Karan_Rajendiran_Resume.pdf"
                className="sketch-btn bg-white text-[#1E1E24] px-4 py-2.5 text-sm font-bold flex items-center gap-2"
              >
                <FileDown className="w-4 h-4" />
                Resume
              </a>
            </div>
          </div>
        </div>

        {/* Right: Sketchbook Paper-Plane Form */}
        <form
          onSubmit={handleSubmit}
          className="border-2 border-dashed border-[#1E1E24] rounded-2xl p-5 sm:p-6 bg-[#FAF7F2] space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#FF6B4A]" />
              Send a Quick Note
            </h3>
            <span className="font-hand text-base text-[#1E1E24]/70">
              * direct to inbox *
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border-2 border-[#1E1E24] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]"
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border-2 border-[#1E1E24] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]"
            />
          </div>

          <textarea
            rows={3}
            required
            placeholder="Tell me about your project or role..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white border-2 border-[#1E1E24] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B4A] resize-none"
          />

          <button
            type="submit"
            className="sketch-btn w-full bg-[#FF6B4A] text-white py-3 font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <div ref={planeRef} className="inline-flex">
              <Send className="w-4 h-4" />
            </div>
            {sent ? "Launching Paper Plane..." : "Send Paper Plane"}
          </button>
        </form>
      </div>
    </section>
  );
}
