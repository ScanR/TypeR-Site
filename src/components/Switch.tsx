import { SWITCH_STATS, VERSUS } from "../data/content";
import Rotator from "./Rotator";

// Why leave Photoshop: the numbers, then the same jobs side by side, Photoshop and TypeR Studio
export default function Switch() {
  return (
    <section className="switch" id="why" aria-labelledby="why-title">
      <div className="wrap">
        <header className="switch__head">
          <span className="tate" aria-hidden="true">ドドド</span>
          <div>
            <p className="switch__kicker">Why switch to TypeR Studio</p>
            <h2 className="h2" id="why-title">
              Not a lighter Photoshop.
              <br />
              <span className="switch__accent" aria-hidden="true">
                A better one for <Rotator words={["manga.", "manhwa.", "comics.", "everything!"]} />
              </span>
              <span className="visually-hidden">A better one for manga, manhwa, comics and everything.</span>
            </h2>
            <p className="sub">
              Photoshop is built for everything, so lettering is always an afterthought. TypeR Studio keeps your Photoshop habits, upgrades the tools you use on manga pages, and adds the ones Adobe never built.
            </p>
          </div>
        </header>

        <ul className="stats">
          {SWITCH_STATS.map((s) => (
            <li key={s.value}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <table className="vs">
          <caption className="visually-hidden">The same jobs, in Photoshop and in TypeR Studio</caption>
          <thead>
            <tr>
              <td />
              <th scope="col" className="vs__ps">In Photoshop</th>
              <th scope="col" className="vs__studio">
                <img src="/images/studio/icon.png" alt="" width={28} height={28} />
                In TypeR Studio
              </th>
            </tr>
          </thead>
          <tbody>
            {VERSUS.map((row) => (
              <tr key={row.job}>
                <th scope="row" className="vs__job">{row.job}</th>
                <td className="vs__ps" data-label="Photoshop">{row.photoshop}</td>
                <td className="vs__studio" data-label="TypeR Studio">{row.studio}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
