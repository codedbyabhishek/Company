import { services } from "../content";

export default function ServicesPage() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Capabilities</p>
        <h2>End-to-end transformation across every layer.</h2>
      </div>
      <div className="grid three">
        {services.map((service) => (
          <article key={service.title}>
            <p className="eyebrow">{service.eyebrow}</p>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="/contact">Request overview</a>
          </article>
        ))}
      </div>
    </section>
  );
}
