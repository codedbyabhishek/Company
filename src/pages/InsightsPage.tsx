import { insights } from "../content";

export default function InsightsPage() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Insights</p>
        <h2>Perspectives shaping the technology agenda.</h2>
      </div>
      <div className="grid three">
        {insights.map((insight) => (
          <article key={insight.title}>
            <h3>{insight.title}</h3>
            <p>{insight.copy}</p>
            <a href="#news">{insight.cta}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
