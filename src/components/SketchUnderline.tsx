"use client";

import React, { useEffect, useRef } from "react";
import { animate } from "animejs";

interface SketchUnderlineProps {
  color?: string;
  className?: string;
}

export default function SketchUnderline({
  color = "#FF6B4A",
  className = "",
}: SketchUnderlineProps) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;

    const length = el.getTotalLength();
    el.style.strokeDasharray = `${length}`;
    el.style.strokeDashoffset = `${length}`;

    animate(el, {
      strokeDashoffset: [length, 0],
      ease: "inOutSine",
      duration: 1200,
      delay: 250,
    });
  }, []);

  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      className={`w-full h-4 overflow-visible ${className}`}
      preserveAspectRatio="none"
    >
      <path
        ref={pathRef}
        d="M3 12.5C58 4.5 142 3.5 257 10.5"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
