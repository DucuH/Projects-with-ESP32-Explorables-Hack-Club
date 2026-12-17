export default function BasicsSection() {
  return (
    <section className="basics" id="learn">
      <div className="basics-photo">
        <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85" alt="Electronics components and a circuit board on a maker's desk" loading="lazy" />
        <div className="photo-stamp">LEARN<br />BY DOING <span>✳</span></div>
      </div>
      <div className="basics-copy">
        <div className="eyebrow"><span className="eyebrow-mark">02 / THE BASICS</span></div>
        <h2>Meet your<br />new favorite<br /><span>little board.</span></h2>
        <p>The ESP32 is a low-cost microcontroller with Wi-Fi and Bluetooth built in. It reads sensors, controls lights and motors, and can send data to the internet—all in a board small enough to tuck into a project.</p>
        <div className="spec-list">
          <div><span className="spec-icon">⌁</span><span><b>Wi-Fi + Bluetooth</b><small>Connect projects without extra modules.</small></span><span className="spec-arrow">↗</span></div>
          <div><span className="spec-icon">⌗</span><span><b>GPIO pins</b><small>Read sensors and control components.</small></span><span className="spec-arrow">↗</span></div>
          <div><span className="spec-icon">⌘</span><span><b>Arduino-friendly</b><small>Start coding with a familiar toolset.</small></span><span className="spec-arrow">↗</span></div>
        </div>
        <a className="text-link" href="#projects">See what you can make <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
