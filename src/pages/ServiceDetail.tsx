import { useParams } from "react-router-dom";
import { services } from "../content";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((item) => item.slug === slug);
  if (!service) {
    return <section className="panel">Service not found.</section>;
  }

  return (
    <section className="panel panel--alt">
      <div className="section-heading">
        <p className="eyebrow">{service.title}</p>
        <h2>{service.description}</h2>
      </div>
      <p>
        Strategy, delivery, and managed operations aligned to {service.title} priorities across
        industries.
      </p>
      <ul className="detail-list">
        <li>Advisory to execution, blending consulting, engineering, and automation.</li>
        <li>Outcome-focused SLAs, security-first operations, and AI/ML enhancements.</li>
        <li>Co-innovation pods with hyperscalers and partner ecosystems.</li>
      </ul>
    </section>
  );
}
