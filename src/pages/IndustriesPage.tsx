import { industries } from "../content";

export default function IndustriesPage() {
  return (
    <section className="panel panel--alt">
      <div className="section-heading">
        <p className="eyebrow">Industries</p>
        <h2>Embedded support for complex, regulated domains.</h2>
      </div>
      <div className="grid four">
        {industries.map((industry) => (
          <article key={industry}>
            <h3>{industry}</h3>
            <p>Tailored roadmaps, compliance expertise, and delivery governance.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
