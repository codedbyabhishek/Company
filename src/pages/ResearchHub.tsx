import { research } from "../content";

export default function ResearchHub() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Research & Innovation</p>
        <h2>Scientific rigor combined with innovation collaboration.</h2>
      </div>
      <div className="grid four">
        {research.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
