import { useRef, useState } from "react";
import CopyButton from "./CopyButton";
import { INSTALL, LINKS } from "../data/content";

type Os = "win" | "mac";

const guessMac = () => /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);

const OS_OPTIONS: { id: Os; label: string }[] = [
  { id: "win", label: "Windows" },
  { id: "mac", label: "macOS" },
];

export default function Install() {
  const [os, setOs] = useState<Os>(() => (guessMac() ? "mac" : "win"));
  const osRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onOsKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = (i + 1) % OS_OPTIONS.length;
    setOs(OS_OPTIONS[next].id);
    osRefs.current[next]?.focus();
  };

  return (
    <section className="install" id="install" aria-labelledby="install-title">
      <div className="wrap">
        <header className="install__head">
          <div>
            <h2 className="h2" id="install-title">
              Install TypeR for Photoshop
            </h2>
            <p className="sub">One command does the whole setup. The installer detects your Photoshop and picks the right edition: the new TypeR (UXP) or Legacy (CEP).</p>
          </div>
        </header>

        <div className="install__grid">
          <div className="setup">
            <div className="os" role="tablist" aria-label="Operating system">
              {OS_OPTIONS.map((o, i) => (
                <button
                  key={o.id}
                  type="button"
                  role="tab"
                  aria-selected={os === o.id}
                  tabIndex={os === o.id ? 0 : -1}
                  ref={(el) => (osRefs.current[i] = el)}
                  onClick={() => setOs(o.id)}
                  onKeyDown={(e) => onOsKey(e, i)}
                >
                  {o.label}
                </button>
              ))}
            </div>

            <ol className="steps steps--lg">
              <li>
                Close Photoshop and open <b>{os === "win" ? "PowerShell" : "Terminal"}</b>.
              </li>
              <li>
                Paste this command and press Enter.
                <div className="code">
                  <CopyButton text={INSTALL[os]} />
                  <pre>
                    <code>{INSTALL[os]}</code>
                  </pre>
                </div>
              </li>
              <li>Pick your edition with the arrow keys and press Enter.</li>
              <li>
                In Photoshop, open <b>Plugins › TypeR › TypeR</b>, or <b>Window › Extensions › TypeR</b> for Legacy.
              </li>
            </ol>

            {os === "mac" && (
              <div className="rosetta">
                <p className="rosetta__title">New TypeR on Apple Silicon: turn Rosetta off</p>
                <p className="rosetta__text">The new TypeR runs natively, and Photoshop is fastest without Rosetta. Intel Macs can skip this.</p>
                <ol className="steps">
                  <li>Quit Photoshop.</li>
                  <li>
                    In Finder, open <b>Applications › Adobe Photoshop</b> and select the <b>Adobe Photoshop</b> app inside (not the folder).
                  </li>
                  <li>
                    Open <b>File › Get Info</b> and untick <b>Open using Rosetta</b>. If the option isn't there, move to the next step.
                  </li>
                  <li>
                    Launch Photoshop from its normal icon. If you used Legacy before, remove the <b>Adobe Photoshop (TypeR)</b> launcher from your Dock: it always forces Rosetta.
                  </li>
                  <li>
                    To confirm, open <b>Activity Monitor</b> and check Adobe Photoshop under the <b>CPU</b> tab: <b>Kind</b> should say <b>Apple</b>, not Intel.
                  </li>
                </ol>
                <p className="rosetta__text">Note: without Rosetta, the Legacy panel no longer appears in Photoshop 2026 and later.</p>
              </div>
            )}
          </div>

          <div className="dl">
            <p className="dl__title">Or install from the ZIP</p>
            <a className="btn btn--line btn--block" href={LINKS.download}>
              Download TypeR 3.0
            </a>
            <ol className="steps">
              <li>
                Extract <code>TypeR.zip</code> completely.
              </li>
              <li>
                {os === "win" ? (
                  <>
                    Run <code>install_win.cmd</code>.
                  </>
                ) : (
                  <>
                    Open Terminal in that folder and run <code>bash install_mac.command</code>.
                  </>
                )}
              </li>
            </ol>
            <p className="fine">Upgrading from 2.x? Your styles, profiles and settings carry over on first launch.</p>
          </div>
        </div>

        <div className="webcard">
          <div>
            <p className="dl__title">Use both side by side</p>
            <p className="webcard__text">In TypeR 3.0.2 and later, Open in TypeR Studio sends your pages and script straight over for cleaning or Flow-mode typesetting. Click Open in Photoshop inside Studio to send them back.</p>
          </div>
          <div className="webcard__cta">
            <a className="btn btn--line" href="#get">
              Get TypeR Studio
            </a>
          </div>
        </div>

        <p className="install__all">
          Release notes and checksums for every build are on <a href={LINKS.releases}>GitHub</a>.
        </p>
      </div>
    </section>
  );
}
