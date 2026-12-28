"use client";

import { useEffect, useRef, useState } from "react";

export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value.replace(/-/g, "\u2011"));

  useEffect(() => {
    const node = ref.current;
    if (!match || !node || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const end = parseFloat(match[1]);
    const decimals = match[1].includes(".") ? 1 : 0;
    const rest = match[2];
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1200);
        setText((end * (1 - (1 - p) ** 3)).toFixed(decimals) + rest);
        if (p < 1) frame = requestAnimationFrame(step);
      };
      setText((0).toFixed(decimals) + rest);
      frame = requestAnimationFrame(step);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
