import { LINKS } from "../data/content";
import { StudioPicker } from "./Downloads";

// The download band of TypeR Studio: this computer's build first, the web version beside it
export default function GetStudio() {
  return (
    <section className="get" id="get" aria-labelledby="get-title">
      <div className="wrap get__grid">
        <div className="get__copy">
          <picture>
            <source srcSet="/images/studio/icon.webp" type="image/webp" />
            <img className="get__icon" src="/images/studio/icon.png" alt="" width={96} height={96} loading="lazy" />
          </picture>
          <h2 className="h2" id="get-title">
            Get TypeR Studio
          </h2>
          <p className="sub">Free, with no account or subscription. Updates itself automatically, and offers to import your TypeR settings on first launch.</p>
        </div>

        <div className="get__card">
          <p className="get__label">Desktop app</p>
          <StudioPicker />
        </div>

        <div className="get__card get__card--web">
          <p className="get__label">Web version</p>
          <p className="get__text">The same workspace, straight in your browser. Nothing to install, and it works on tablets too.</p>
          <a className="btn btn--line btn--block" href={LINKS.web}>
            Open TypeR Studio for Web
          </a>
          <p className="downloads__fine">
            Browse every release on <a href={LINKS.studioReleases}>GitHub</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
