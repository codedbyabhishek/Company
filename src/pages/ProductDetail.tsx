import { useParams } from "react-router-dom";
import { products } from "../content";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((item) => item.slug === slug);
  if (!product) {
    return <section className="panel">Product not found.</section>;
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">{product.title}</p>
        <h2>{product.description}</h2>
      </div>
      <p>
        Purpose-built platform with industry accelerators, governance, and partner integrations to
        scale enterprise programs.
      </p>
      <ul className="detail-list">
        <li>Cloud-native architecture with modular services.</li>
        <li>AI, automation, and analytics woven into every capability.</li>
        <li>Customer success teams ensuring fast adoption.</li>
      </ul>
    </section>
  );
}
