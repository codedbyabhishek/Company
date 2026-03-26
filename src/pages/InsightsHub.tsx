import { insightsHub } from "../content";

export default function InsightsHub() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Insights Hub</p>
        <h2>Thought leadership and customer stories.</h2>
      </div>
      <div className="grid three">
        {insightsHub.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
