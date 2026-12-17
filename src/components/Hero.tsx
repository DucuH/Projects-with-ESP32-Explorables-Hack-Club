export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A maker&apos;s guide to the ESP32</div>
          <h1>Small board.<br /><span>Big ideas.</span></h1>
          <p className="hero-intro">A practical field guide to making things that sense, think, and connect. Pick a project, follow the wiring, and bring your first idea to life.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">Find your first build <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="#learn">New to ESP32? <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-note">
            <div className="avatar-stack" aria-hidden="true"><span>01</span><span>02</span><span>03</span></div>
            <p><strong>Start simple. Make it yours.</strong><br />28 builds, from first steps to wireless.</p>
          </div>
        </div>
        <div className="hero-visual">
          <img className="hero-board-photo" src={`${import.meta.env.BASE_URL}images/esp32-board.png`} alt="ESP32 development board with pin headers and USB connector" />
        </div>
        <div className="hero-index"><span>01</span><span className="index-rule" /><span>03</span></div>
      </section>
      <section className="ticker" aria-label="What you can build">
        <div className="ticker-track">
          <div className="ticker-group">
            <span>MAKE IT SENSE</span><b aria-hidden="true">✳</b>
            <span>MAKE IT CONNECT</span><b aria-hidden="true">✳</b>
            <span>MAKE IT YOURS</span><b aria-hidden="true">✳</b>
          </div>
          <div className="ticker-group" aria-hidden="true">
            <span>MAKE IT SENSE</span><b>✳</b>
            <span>MAKE IT CONNECT</span><b>✳</b>
            <span>MAKE IT YOURS</span><b>✳</b>
          </div>
        </div>
      </section>
    </>
  );
}
