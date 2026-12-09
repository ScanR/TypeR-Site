import { STUDIO_TOOLS } from "../data/content";

// What TypeR Studio does better than Photoshop, what only it does, and what stays as in Photoshop,
// under the chapter in Flow mode
export default function StudioTools() {
  return (
    <section className="studio-tools" id="studio-tools" aria-labelledby="studio-tools-title">
      <div className="wrap">
        <header className="studio-tools__head">
          <h2 className="h2" id="studio-tools-title">
            Better tools. New tools. Zero relearning.
          </h2>
          <p className="sub">TypeR Studio is not a cut-down clone. The Photoshop tools you rely on, improved for manga pages, the ones Photoshop never had, and the habits you already know. More arrives with every update.</p>
        </header>

        <figure className="shot">
          <picture>
            <source srcSet="/images/studio/flow.webp" type="image/webp" />
            <img src="/images/studio/flow.jpg" alt="TypeR Studio in Flow mode: four pages of a chapter side by side, with the TypeR panel and Layers panel beside them" loading="lazy" width={2400} height={1434} />
          </picture>
          <figcaption>Four pages of a chapter in Flow mode, reading right to left.</figcaption>
        </figure>

        <div className="groups">
          {STUDIO_TOOLS.map((group) => (
            <section className="group" key={group.title} aria-label={group.title}>
              <h3 className="group__title">{group.title}</h3>
              <p className="group__sub">{group.sub}</p>
              <dl className="tools tools--one">
                {group.tools.map((tool) => (
                  <div key={tool.title}>
                    <dt>
                      {tool.title}
                      {tool.isNew && <span className="badge">New</span>}
                    </dt>
                    <dd>{tool.body}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
