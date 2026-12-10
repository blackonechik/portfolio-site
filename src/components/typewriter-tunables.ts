import { defineTunables } from "@/lib/tuner";

/** Rhythm of the heading typewriter, read per keystroke so edits apply live. */
export const typewriterTuner = defineTunables("typewriter", "Typewriter", {
  typeMs: {
    label: "Type ms",
    min: 10,
    max: 200,
    step: 1,
    default: 55,
    info: "Pause between typed characters.",
  },
  eraseMs: {
    label: "Erase ms",
    min: 5,
    max: 120,
    step: 1,
    default: 26,
    info: "Pause between deleted characters — usually faster than typing.",
  },
  holdMs: {
    label: "Hold ms",
    min: 400,
    max: 8000,
    step: 100,
    default: 2800,
    info: "How long the finished line stays before it is erased.",
  },
  restartMs: {
    label: "Restart ms",
    min: 100,
    max: 4000,
    step: 50,
    default: 700,
    info: "Empty-line pause before the next typing pass.",
  },
  startMs: {
    label: "Start ms",
    min: 0,
    max: 4000,
    step: 50,
    default: 200,
    info: "Delay after the heading scrolls into view before the first keystroke.",
  },
});
