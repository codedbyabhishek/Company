import { legalPages } from "../content";

export default function LegalPage() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Legal</p>
        <h2>Policies, declarations, and safeguards.</h2>
      </div>
      <div className="grid three">
        {legalPages.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
