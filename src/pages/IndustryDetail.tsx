import { useParams } from "react-router-dom";
import { industries } from "../content";

export default function IndustryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) {
    return <section className="panel">Industry not found.</section>;
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">{industry.title}</p>
        <h2>{industry.description}</h2>
      </div>
      <p>
        Deep domain playbook, compliance-ready frameworks, and digital services tailored to{" "}
        {industry.title} customers.
      </p>
      <ul className="detail-list">
        <li>Experience centers and labs embedded with clients.</li>
        <li>Outcome-based pricing and risk-managed delivery.</li>
        <li>Cloud-native, data-driven, and secure ecosystems.</li>
      </ul>
    </section>
  );
}
