import type { ReactNode } from "react";
import type { Step } from "../data/content";

// The scroll story: a clip stays on screen while the steps go by, and each step plays its own.
// useScrollChoreography drives it (#scene, .step, .reel__clip). One per page.
export default function Story({
  id,
  title,
  sub,
  tate,
  steps,
  width,
  height,
  children,
}: {
  id: string;
  title: ReactNode;
  sub: ReactNode;
  tate: string;
  steps: Step[];
  width: number;
  height: number;
  children?: ReactNode;
}) {
  return (
    <section className="story" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="story__head">
          <span className="tate" aria-hidden="true">{tate}</span>
          <div>
            <h2 className="h2" id={`${id}-title`}>
              {title}
            </h2>
            <p className="sub">{sub}</p>
          </div>
        </header>

        <div className="story__grid">
          <div className="story__scene">
            <div className="reel" id="scene" data-step="0" aria-hidden="true" style={{ aspectRatio: `${width} / ${height}` }}>
              {steps.map((s) => (
                <video
                  className="reel__clip"
                  src={`/videos/${s.clip}.mp4`}
                  poster={`/videos/${s.clip}.jpg`}
                  width={width}
                  height={height}
                  muted
                  loop
                  playsInline
                  preload="none"
                  key={s.n}
                />
              ))}
            </div>
            <ol className="story__dots" aria-hidden="true">
              {steps.map((s) => (
                <li key={s.n} />
              ))}
            </ol>
          </div>

          <ol className="story__steps">
            {steps.map((s) => (
              <li className="step" data-step={s.n} key={s.n}>
                <h3>
                  {s.badge && <span className="badge badge--soft">{s.badge}</span>}
                  {s.title}
                </h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
        {children}
      </div>
    </section>
  );
}
