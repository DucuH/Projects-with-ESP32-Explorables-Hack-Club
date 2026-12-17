export default function StarterKit() {
  return (
    <section className="starter-kit section-wrap" id="about">
      <div className="kit-intro">
        <div className="eyebrow"><span className="eyebrow-mark">03 / GETTING STARTED</span></div>
        <h2>One board.<br /><span>A whole world.</span></h2>
        <p>You don&apos;t need a full lab. Start with a few parts, a USB cable, and a little curiosity. Each project lists exactly what you need before you begin.</p>
        <a className="button button-outline" href="#projects">Choose your first build <span aria-hidden="true">↗</span></a>
      </div>
      <div className="kit-panel">
        <div className="kit-panel-head"><span>YOUR STARTER BENCH</span><span>01—04</span></div>
        <div className="kit-item"><span className="kit-index">01</span><span className="kit-symbol">▰</span><span><b>ESP32 development board</b><small>USB-C or Micro-USB board</small></span><span className="kit-check">✓</span></div>
        <div className="kit-item"><span className="kit-index">02</span><span className="kit-symbol">⌁</span><span><b>USB data cable</b><small>For power and uploading code</small></span><span className="kit-check">✓</span></div>
        <div className="kit-item"><span className="kit-index">03</span><span className="kit-symbol">▦</span><span><b>Breadboard + jumper wires</b><small>Build without soldering</small></span><span className="kit-check">✓</span></div>
        <div className="kit-item"><span className="kit-index">04</span><span className="kit-symbol">✳</span><span><b>A few sensors &amp; LEDs</b><small>Each project lists its exact parts</small></span><span className="kit-check">✓</span></div>
        <div className="kit-foot"><span>NO SOLDERING REQUIRED</span><span>READY WHEN YOU ARE ↗</span></div>
      </div>
    </section>
  );
}
