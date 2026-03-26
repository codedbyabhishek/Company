import { whoWeAre } from "../content";

export default function WhoWeAre() {
  return (
    <section className="panel careers">
      <div className="section-heading">
        <p className="eyebrow">Who We Are</p>
        <h2>Purpose, brand, and leadership driving global impact.</h2>
      </div>
      <div className="grid three">
        {whoWeAre.map((row) => (
          <article key={row.title}>
            <h3>{row.title}</h3>
            <p>{row.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
