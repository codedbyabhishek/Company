import { Link } from "react-router-dom";
import { products } from "../content";

export default function ProductsHub() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Products & Platforms</p>
        <h2>Proprietary platforms powering enterprise outcomes.</h2>
      </div>
      <div className="grid five">
        {products.map((product) => (
          <article key={product.slug}>
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <Link to={"/products/" + product.slug}>View details</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
