import { investors } from "../content";

export default function InvestorsPage() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Investors</p>
        <h2>Financial, ESG, and governance information.</h2>
      </div>
      <div className="grid four">
        {investors.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
