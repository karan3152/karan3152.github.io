"use client";

import React from "react";
import { Lottie } from "lottie-react";

// Self-contained Lottie JSON: Bouncing Cartoon Spark / Star
const sparkAnimationData = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 100,
  h: 100,
  nm: "CartoonSpark",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Star",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [180] },
            { t: 30, s: [180], e: [360] },
            { t: 60, s: [360] },
          ],
        },
        p: { a: 0, k: [50, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [85, 85, 100], e: [110, 110, 100] },
            { t: 30, s: [110, 110, 100], e: [85, 85, 100] },
            { t: 60, s: [85, 85, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "sr",
          sy: 1,
          d: 1,
          pt: { a: 0, k: 4 },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 0 },
          ir: { a: 0, k: 14 },
          is: { a: 0, k: 0 },
          or: { a: 0, k: 34 },
          os: { a: 0, k: 0 },
          nm: "Polystar",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.98, 0.8, 0.08, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.12, 0.12, 0.14, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 },
          lc: 2,
          lj: 2,
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

// Self-contained Lottie JSON: Floating Paper Plane / Pulse Dot
const pulsePlaneData = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 120,
  h: 120,
  nm: "FloatingOrb",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Orb",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [60, 68, 0], e: [60, 50, 0] },
            { t: 30, s: [60, 50, 0], e: [60, 68, 0] },
            { t: 60, s: [60, 68, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          d: 1,
          s: { a: 0, k: [46, 46] },
          p: { a: 0, k: [0, 0] },
          nm: "Ellipse",
        },
        {
          ty: "fl",
          c: { a: 0, k: [1, 0.42, 0.29, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.12, 0.12, 0.14, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 5 },
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

export function LottieSpark({ className = "w-10 h-10" }: { className?: string }) {
  return <Lottie src={sparkAnimationData} loop className={className} />;
}

export function LottieFloatOrb({ className = "w-14 h-14" }: { className?: string }) {
  return <Lottie src={pulsePlaneData} loop className={className} />;
}
