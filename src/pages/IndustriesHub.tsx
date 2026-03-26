import { Link } from "react-router-dom";
import { industries } from "../content";

export default function IndustriesHub() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Industries</p>
        <h2>Tailored solutions across 14 sectors.</h2>
      </div>
      <div className="grid four">
        {industries.map((item) => (
          <article key={item.slug}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <Link to={"/industries/" + item.slug}>Explore {item.title}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
