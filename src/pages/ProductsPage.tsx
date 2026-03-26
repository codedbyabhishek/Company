import { whatWeDoItems } from "../content";

export default function ProductsPage() {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Products & Research</p>
        <h2>Composable IP and research that jump-starts transformation.</h2>
      </div>
      <div className="grid five">
        {whatWeDoItems.map((block) => (
          <article key={block.title}>
            <h3>{block.title}</h3>
            <p>{block.description}</p>
          </article>
        ))}
      </div>
      <div className="section-highlight">
        <h3>Signature IP suites</h3>
        <p>
          Every engagement layers Innovara’s IP — CHROMA™ for cloud journeys, TCS ADD™ for data
          governance, AI mediation frameworks, and digital twin studios — so platforms are secure,
          traceable, and measurable from day one.
        </p>
      </div>
    </section>
  );
}
