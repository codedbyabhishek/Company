import { Link } from "react-router-dom";
import { services } from "../content";

export default function ServicesHub() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h2>Core offerings shaping enterprise digitalization.</h2>
      </div>
      <div className="grid three">
        {services.map((item) => (
          <article key={item.slug}>
            <p className="eyebrow">{item.title}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <Link to={"/services/" + item.slug}>Explore {item.title}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
