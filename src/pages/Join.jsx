import { Link } from "react-router-dom";

export default function Join() {
  return (
    <div className="join-page">
      <section className="join-hero page-hero">
        <div className="join-hero-image" aria-hidden="true" />
        <div className="join-hero-content page-hero-content">
          <h1>Help Build the Future of Space Travel</h1>
          <p>Recruiting start of 2027!</p>
          <Link to="/contact" className="btn">Apply Here</Link>
        </div>
      </section>

      <section className="join-section join-openings">
        <div className="join-opening-image" aria-hidden="true" />
        <div className="join-opening-content">
          <p className="eyebrow">Current Openings</p>
          <h2>Bring your curiosity</h2>
          <div className="opening-list">
            <article><span>Control Systems</span><h3>Control System Algorithm Engineer</h3><p>Build stabilization, state estimation, sensor fusion, and closed-loop trajectory systems.</p></article>
            <article><span>Control Systems</span><h3>Simulation &amp; Modelling Engineer</h3><p>Build high-fidelity flight simulations that guide design and mission planning.</p></article>
            <article><span>Aerodynamics</span><h3>Aerodynamics Engineer</h3><p>Develop CFD data and aerodynamic models to improve vehicle performance.</p></article>
            <article><span>Propulsion R&amp;D</span><h3>Propulsion R&amp;D Member</h3><p>Research and develop nozzles, injectors, thrust chambers, cooling, valves, and sensors.</p></article>
          </div>
        </div>
      </section>

      <section className="join-details join-section">
        <h2>What we look for</h2>
        <div className="join-details-grid">
          <div>
            <h3>General Qualifications</h3>
            <ul>
              <li>Outstanding written and oral communication skills</li>
              <li>Ability to promote teamwork and leadership within a discipline</li>
              <li>Effective time management and organizational skills</li>
              <li>Professional contribution and quality of work</li>
            </ul>
          </div>
          <div>
            <h3>Education &amp; Experience</h3>
            <ul>
              <li>All levels of experience are encouraged to apply</li>
              <li>Curiosity, care, and a willingness to learn</li>
              <li>Portfolios and related experience are valued</li>
            </ul>
          </div>
          <div>
            <h3>General Details</h3>
            <ul>
              <li>Part-time, volunteer student design team position</li>
              <li>Hybrid remote and in-person collaboration</li>
              <li>Minimum commitment of 6 hours each week</li>
              <li>Typically a minimum 12-month project commitment</li>
            </ul>
          </div>
        </div>
        <p className="join-statement">SFU Rocketry is an inclusive and equal-opportunity organization. We welcome, include, and respect all people who want to help advance aerospace technology.</p>
      </section>
    </div>
  );
}
