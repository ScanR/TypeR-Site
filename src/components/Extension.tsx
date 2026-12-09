import { useEffect, useRef } from "react";
import { LINKS, STORY_STEPS } from "../data/content";
import { reducedMotion } from "../lib/motion";

// TypeR for Photoshop: the extension, still used every day. Its 3.0 clips play while on screen.
export default function Extension() {
  const grid = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const videos = Array.from(grid.current?.querySelectorAll("video") ?? []);
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          const v = target as HTMLVideoElement;
          if (isIntersecting && !reducedMotion()) v.play().catch(() => {});
          else v.pause();
        }),
      { threshold: 0.5 },
    );
    videos.forEach((v) => seen.observe(v));
    return () => seen.disconnect();
  }, []);

  return (
    <section className="ext" id="photoshop" aria-labelledby="photoshop-title">
      <div className="wrap">
        <header className="ext__head">
          <span className="tate" aria-hidden="true">第三話</span>
          <div className="ext__intro">
            <p className="ext__kicker">
              <img src="/images/typer-logo.png" alt="" width={28} height={28} /> TypeR for Photoshop
            </p>
            <h2 className="h2" id="photoshop-title">
              Still using Photoshop? TypeR 3.0 has your back.
            </h2>
            <p className="sub">
              Not ready to leave Photoshop yet? The free panel typesetters rely on every day got a major overhaul in <a href={LINKS.news3}>version 3.0</a>: native in Photoshop 2025 and later, with a Legacy edition back to CC 2015.
            </p>
            <div className="ext__cta">
              <a className="btn btn--fill" href="#install">
                Install the extension
              </a>
              <a className="btn btn--line" href="#trailer">
                Watch the 3.0 trailer
              </a>
            </div>
          </div>
        </header>

        <ol className="clips" ref={grid}>
          {STORY_STEPS.map((s) => (
            <li className="clip" key={s.n}>
              <div className="clip__media">
                <video src={`/videos/${s.clip}.mp4`} poster={`/videos/${s.clip}.jpg`} width={1440} height={776} muted loop playsInline preload="none" aria-hidden="true" />
              </div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
