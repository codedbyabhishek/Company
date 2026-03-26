import { stats, timelinePhases, events, news } from "../content";

export default function HomePage() {
  return (
    <>
      <section className="hero__panel">
        <p className="hero__eyebrow">Building perpetually adaptive enterprises</p>
        <h1>Purpose-led technology that keeps businesses prepared for constant change.</h1>
        <p className="hero__lead">
          Innovara unites deep industry expertise, composable architectures, and AI-first delivery to
          accelerate transformation while staying resilient and human centered.
        </p>
        <div className="hero__actions">
          <a className="btn" href="/services">
            Explore services
          </a>
          <a className="btn btn--secondary" href="/insights">
            Read insights
          </a>
        </div>
      </section>

      <section className="stats" aria-label="Performance highlights">
        {stats.map((stat) => (
          <article key={stat.label}>
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="timeline panel">
        <div className="section-heading">
          <p className="eyebrow">Modern delivery</p>
          <h2>How Innovara guides programs from aspiration to impact.</h2>
        </div>
        <ol>
          {timelinePhases.map((phase) => (
            <li key={phase.title}>
              <strong>{phase.title}</strong>
              <p>{phase.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel events" aria-label="Upcoming events">
        <div className="section-heading">
          <p className="eyebrow">Insights</p>
          <h2>Upcoming conversations and recognized thought leadership.</h2>
        </div>
        <div className="events__list">
          {events.map((event) => (
            <article key={event.title}>
              <p className="eyebrow">{event.label}</p>
              <h3>{event.title}</h3>
              <p>{event.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel panel--alt news">
        <div className="section-heading">
          <p className="eyebrow">Newsroom</p>
          <h2>Fresh announcements and recognition.</h2>
        </div>
        <div className="news__grid">
          {news.map((article) => (
            <article key={article.title}>
              <span className="date">{article.date}</span>
              <h3>{article.title}</h3>
              <p>{article.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
