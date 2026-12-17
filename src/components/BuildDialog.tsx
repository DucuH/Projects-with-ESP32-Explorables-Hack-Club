import { useEffect, useRef, useState } from "react";
import type { Project } from "../types";

interface BuildDialogProps {
  project: Project | null;
  onClose: () => void;
}

export default function BuildDialog({ project, onClose }: BuildDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy code");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  useEffect(() => setCopyLabel("Copy code"), [project]);

  async function copyCode() {
    if (!project) return;
    try {
      await navigator.clipboard.writeText(project.code);
      setCopyLabel("Copied!");
    } catch (error) {
      setCopyLabel("Copy unavailable");
      console.error("Could not copy sketch to clipboard:", error);
    }
  }

  return (
    <dialog
      className="build-dialog"
      ref={dialogRef}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}
    >
      {project && (
        <>
          <div className="dialog-top">
            <div>
              <span className="dialog-kicker">BUILD {project.number} / STARTER · {project.tags.join(" + ").toUpperCase()}</span>
              <h2 id="dialog-title">{project.title}</h2>
            </div>
            <button className="dialog-close" aria-label="Close build guide" onClick={() => dialogRef.current?.close()} type="button">×</button>
          </div>
          <div className="dialog-scroll">
            <p className="dialog-intro">{project.intro}</p>
            <section className="tutorial-section">
              <div className="tutorial-heading"><span>01</span><h3>Gather your parts</h3></div>
              <ul className="parts-list">{project.parts.map((part) => <li key={part}>{part}</li>)}</ul>
            </section>
            <section className="tutorial-section">
              <div className="tutorial-heading"><span>02</span><h3>Wire it up</h3></div>
              <p className="section-hint">Disconnect USB power before changing wires. Check your board's pin labels before connecting.</p>
              <div className="wiring-wrap">
                <table className="wiring-table">
                  <thead><tr><th>ESP32 PIN</th><th>CONNECT TO</th><th>NOTE</th></tr></thead>
                  <tbody>
                    {project.wiring.map((row, index) => (
                      <tr key={`${row.pin}-${index}`}>
                        <td>{row.pin}</td><td>{row.connection}</td><td>{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="safety-note">{project.safety}</div>
            </section>
            <section className="tutorial-section">
              <div className="tutorial-heading"><span>03</span><h3>Upload the code</h3></div>
              <ol className="steps-list">{project.setup.map((step) => <li key={step}>{step}</li>)}</ol>
              <p className="official-link">
                <a href="https://docs.espressif.com/projects/arduino-esp32/en/latest/installing.html" target="_blank" rel="noreferrer">Official Arduino-ESP32 setup guide ↗</a>
              </p>
              <div className="code-window">
                <div className="code-head">
                  <span><i /><i /><i /> ESP32_SKETCH.ino</span>
                  <button className="copy-code" onClick={copyCode} type="button">{copyLabel}</button>
                </div>
                <pre><code>{project.code}</code></pre>
              </div>
            </section>
            <div className="dialog-finish"><span>MAKE IT YOURS</span><p>{project.next}</p></div>
          </div>
        </>
      )}
    </dialog>
  );
}
