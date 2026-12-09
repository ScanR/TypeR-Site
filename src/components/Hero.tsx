import { LINKS, STUDIO_POINTS } from "../data/content";
import { openDownloads } from "./Downloads";

// TypeR Studio first: the app's window, typeset with the panel, tilted back and flattening as you scroll
// (public/images/studio/, from scripts/shoot-studio.mjs)
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__lines" aria-hidden="true" />
      <div className="hero__dots" aria-hidden="true" />
      <div className="wrap">
        <div className="hero__grid">
          <div className="hero__copy">
            <p className="hero__version">
              <span className="badge badge--soft">New</span>
              <a href={LINKS.newsStudio}>Flow mode, Auto Perspective and Actions</a> just landed in Studio
            </p>
            <h1 className="hero__title">
              <span className="hero__line">Quit</span>
              <span className="hero__line">Photoshop.</span>
              <span className="hero__done" aria-label="Finally.">
                <svg viewBox="0 0 300 150" aria-hidden="true" preserveAspectRatio="none">
                  <path d="M150 6C72 6 8 36 8 74c0 25 27 47 68 59l-10 15 34-10c16 3 33 5 50 5 78 0 142-31 142-69S228 6 150 6z" />
                </svg>
                <span>Finally.</span>
              </span>
            </h1>
          </div>
          <div className="hero__side">
            <p className="hero__lead">
              <b>TypeR Studio</b> is the free app built to make you quit Photoshop. Lighter, faster, made by a typesetter for typesetters and cleaners, with real PSD files and TypeR built in.
            </p>
            <div className="hero__cta">
              <a className="btn btn--fill" href="#get" onClick={openDownloads}>
                Download TypeR Studio
              </a>
              <a className="btn btn--line" href={LINKS.web}>
                Open in your browser
              </a>
            </div>
            <p className="hero__fine">
              Free on Mac, Windows, Linux and in your browser. Not ready to switch yet? <a href="#photoshop">TypeR for Photoshop</a> is still here.
            </p>
          </div>
        </div>

        <div className="stage" id="stage" aria-hidden="true">
          <div className="stage__rig">
            <span className="sfx sfx--gogo" data-depth="34">ゴゴゴ</span>
            <figure className="stage__window" data-depth="12">
              <div className="stage__bar">
                <i /><i /><i />
                <span>TypeR Studio</span>
              </div>
              <picture>
                <source srcSet="/images/studio/window.webp" type="image/webp" />
                <img src="/images/studio/window.jpg" alt="" width={1785} height={939} fetchPriority="high" />
              </picture>
            </figure>
            <picture className="stage__icon" data-depth="40">
              <source srcSet="/images/studio/icon.webp" type="image/webp" />
              <img src="/images/studio/icon.png" alt="" width={256} height={256} />
            </picture>
            <span className="sfx sfx--don" data-depth="48">ドン!</span>
          </div>
        </div>

        <ul className="points" aria-label="Why TypeR Studio">
          {STUDIO_POINTS.map((p) => (
            <li key={p.title}>
              <h2>{p.title}</h2>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
