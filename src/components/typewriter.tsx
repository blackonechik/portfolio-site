"use client";

import { useEffect, useRef, useState } from "react";
import { typewriterTuner } from "./typewriter-tunables";

/**
 * Types its text out, holds, erases, and starts over — the console voice of
 * the site applied to section headings.
 *
 * The finished line stays in the document twice: once for screen readers and
 * once as an invisible copy that sizes the block, so the heading never changes
 * height mid-word and nothing below it jumps. The loop pauses while the
 * heading is off-screen or the tab is hidden, and reduced-motion visitors get
 * the finished line straight away.
 */
export default function Typewriter({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(text.length);
      return;
    }

    let cancelled = false;
    let started = false;
    let onScreen = false;
    let erasing = false;
    let index = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = (delay: number, next: () => void) => {
      timer = setTimeout(next, delay);
    };

    const run = () => {
      if (cancelled) return;
      // Off-screen sections and background tabs keep their place without
      // burning a keystroke timer every few milliseconds.
      if (!onScreen || document.hidden) {
        schedule(250, run);
        return;
      }

      const rhythm = typewriterTuner.read();

      if (!erasing) {
        if (index < text.length) {
          index += 1;
          setTyped(index);
          schedule(rhythm.typeMs, run);
        } else {
          erasing = true;
          schedule(rhythm.holdMs, run);
        }
        return;
      }

      if (index > 0) {
        index -= 1;
        setTyped(index);
        schedule(rhythm.eraseMs, run);
      } else {
        erasing = false;
        schedule(rhythm.restartMs, run);
      }
    };

    const element = ref.current;
    const observer = element
      ? new IntersectionObserver(
          (entries) => {
            onScreen = entries.some((entry) => entry.isIntersecting);
            if (!onScreen || started) return;
            started = true;
            schedule(typewriterTuner.read().startMs, run);
          },
          { threshold: 0.4 },
        )
      : null;

    if (element) observer?.observe(element);
    else schedule(0, run);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      observer?.disconnect();
    };
  }, [text]);

  return (
    <span ref={ref} className={`grid ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="grid">
        <span className="invisible col-start-1 row-start-1">{text}</span>
        <span className="col-start-1 row-start-1">
          {text.slice(0, typed)}
          <span aria-hidden className="type-caret" />
        </span>
      </span>
    </span>
  );
}
