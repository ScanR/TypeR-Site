import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { reducedMotion } from "../lib/motion";

// One word at a time, each sliding in from below as the last one leaves upwards; the box follows
// the width of the word shown. Hidden from screen readers: the heading says it whole beside it.
export default function Rotator({ words, every = 2200 }: { words: string[]; every?: number }) {
  const [shown, setShown] = useState(0);
  const [width, setWidth] = useState<number>();
  const items = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion()) return;
    const timer = setInterval(() => setShown((n) => (n + 1) % words.length), every);
    return () => clearInterval(timer);
  }, [words.length, every]);

  useLayoutEffect(() => {
    const measure = () => setWidth(items.current[shown]?.offsetWidth);
    measure();
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [shown]);

  const left = (shown - 1 + words.length) % words.length;
  return (
    <span className="rotator" style={{ width }} aria-hidden="true">
      {words.map((word, k) => (
        <span
          className={`rotator__word${k === shown ? " is-in" : k === left ? " is-out" : ""}`}
          ref={(el) => {
            items.current[k] = el;
          }}
          key={word}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
