import { newsroom } from "../content";

export default function NewsroomPage() {
  return (
    <section className="panel panel--alt">
      <div className="section-heading">
        <p className="eyebrow">Newsroom</p>
        <h2>Press, alerts, and media resources.</h2>
      </div>
      <div className="grid three">
        {newsroom.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
