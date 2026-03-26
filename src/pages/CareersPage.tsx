import { careerRegions } from "../content";

export default function CareersPage() {
  return (
    <section className="panel careers">
      <div className="section-heading">
        <p className="eyebrow">Careers</p>
        <h2>Join the minds building responsible transformation.</h2>
      </div>
      <div className="careers__grid">
        <div>
          <h3>Global programs</h3>
          <p>
            Work across continents with client teams, innovation labs, and social impact initiatives backed by mentorship and conscious culture squads.
          </p>
        </div>
        <div>
          <h3>Growth tracks</h3>
          <p>
            Technical fellowship, leadership rotations, and continuous learning help you steer a purposeful career.
          </p>
        </div>
        <div className="careers__cta">
          <p>Craft your next opportunity</p>
          <a className="btn" href="/contact">
            View openings
          </a>
        </div>
      </div>
      <div className="careers__regions">
        <p className="eyebrow">Global locations</p>
        <div className="chip-grid">
          {careerRegions.map((region) => (
            <span key={region}>{region}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
