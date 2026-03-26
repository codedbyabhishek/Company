import { FormEvent, useState } from "react";

const stats = [
  {
    value: "70+",
    label: "Countries with Innovara engagements",
  },
  {
    value: "4.8M+",
    label: "AI and automation hours delivered in 2025",
  },
  {
    value: "96%",
    label: "Retention on multi-year programs",
  },
  {
    value: "45",
    label: "Innovation labs focused on sustainability, cyber, and generative AI",
  },
];

const whatWeDoItems = [
  {
    title: "Industries",
    description:
      "Financial services, public sector, energy, manufacturing, healthcare, and hypergrowth software companies can tap our practices for context-aware roadmaps.",
  },
  {
    title: "Services",
    description:
      "AI & data strategy, cloud modernization, cybersecurity and trust, cognitive operations, consulting, and managed services for mission-critical programs.",
  },
  {
    title: "Products & Platforms",
    description:
      "CHROMA™, TCS ADD™, iON, and digital twin orchestrators deliver repeatable outcomes with measurable governance.",
  },
  {
    title: "Research & Innovation",
    description:
      "Pace™ innovation forums, research labs, and alliance centers turn speculative technology into executable pilots.",
  },
  {
    title: "Alliances",
    description:
      "Tightly integrated partnerships with hyperscalers, SaaS leaders, and academic institutions bring assurance and scale.",
  },
];

const services = [
  {
    eyebrow: "Strategy + Advisory",
    title: "Future-ready operating models",
    description:
      "We map technology, people, sustainability, and finance strategies so clients move to cloud-native platforms with confidence.",
  },
  {
    eyebrow: "Engineering",
    title: "Intelligent products at scale",
    description:
      "Full-stack squads build composable platforms fueled by data fabrics, predictive analytics, and automation pipelines.",
  },
  {
    eyebrow: "Managed Services",
    title: "Always-on operations",
    description:
      "24x7 delivery network with observability, security, and workforce augmentation ensures every release is resilient and compliant.",
  },
];

const industries = [
  "Financial Services",
  "Energy & Utilities",
  "Manufacturing",
  "Public Sector",
  "Healthcare & Life Sciences",
  "Retail & Consumer",
  "Telecom",
  "Transport & Logistics",
];

const timelinePhases = [
  {
    title: "Insight labs",
    copy: "Immersion workshops that align strategy, risk, and technology teams before any build begins.",
  },
  {
    title: "Alpha squads",
    copy: "Dedicated pods prototype in 30-day sprints and show measurable ROI with live data.",
  },
  {
    title: "Scale engines",
    copy: "Standardized launch playbooks enable repeatable deployment across regions.",
  },
  {
    title: "Continuity partners",
    copy: "Augmentation plus automation keeps operations evolving post-launch.",
  },
];

const events = [
  {
    label: "Event",
    title: "April 30, 2026 · Leadership Exchange",
    copy: "Driving efficiency across the digital thread with operations and strategy leaders.",
  },
  {
    label: "Event",
    title: "April 22, 2026 · Google Cloud Next ’26",
    copy: "Demonstrating cloud-first innovation, partnerships, and platform acceleration.",
  },
  {
    label: "Event",
    title: "April 20, 2026 · Hannover Messe 2026",
    copy: "Showcasing digital engineering, sustainability services, and industrial autonomy.",
  },
];

const news = [
  {
    date: "March 20, 2026",
    title: "Strategic AI partnership with Swissport",
    copy: "Extending collaboration to accelerate AI-led transformation across airport operations.",
  },
  {
    date: "March 19, 2026",
    title: "Modern airline retailing partnership with Amadeus",
    copy: "Co-innovating to unlock modern retail journeys and operational agility.",
  },
  {
    date: "March 19, 2026",
    title: "Reinforcing partnership with ABB",
    copy: "Strengthening IT, AI, and engineering collaboration for industrial innovation.",
  },
];

const insights = [
  {
    title: "Rewriting resilience",
    copy: "Adaptive architectures are the backbone of every growth story today.",
    cta: "Read briefing",
  },
  {
    title: "AI, but reliable",
    copy: "Designing guardrails and explainability into generative intelligence journeys.",
    cta: "Download insights",
  },
  {
    title: "Next-stage sustainability",
    copy: "The carbon-aware enterprise: metrics that join finance and operations.",
    cta: "Explore research",
  },
];

const careerRegions = [
  "India",
  "Americas",
  "Asia Pacific",
  "Europe & UK",
  "Middle East & Africa",
  "USA",
  "Germany",
  "Singapore",
  "Brazil",
  "Australia",
];

function App() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("sending");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      topic: formData.get("topic"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      setFormStatus("sent");
      event.currentTarget.reset();
    } catch (error) {
      console.error(error);
      setFormStatus("error");
    }
  };

  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="nav">
          <div className="nav__brand">
            <span className="nav__mark">Innovara</span>
            <small>Perpetually Adaptive Enterprise</small>
          </div>
          <div className="nav__links">
            <a href="#what-we-do">What we do</a>
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
            <a href="#insights">Insights</a>
            <a href="#careers">Careers</a>
            <a className="btn btn--ghost" href="#contact">
              Contact
            </a>
          </div>
        </nav>
        <div className="hero__content">
          <div>
            <p className="hero__eyebrow">Building perpetually adaptive enterprises</p>
            <h1>Purpose-led technology that keeps businesses prepared for constant change.</h1>
            <p className="hero__lead">
              Innovara unites deep industry expertise, composable architectures, and AI-first delivery
              so you can accelerate transformation while remaining resilient and human-centered.
            </p>
            <div className="hero__actions">
              <a className="btn" href="#what-we-do">
                Explore what we do
              </a>
              <a className="btn btn--secondary" href="#insights">
                Read insights
              </a>
            </div>
          </div>
          <div className="hero__card">
            <p className="hero__card-title">Delivery pulse</p>
            {stats.map((stat) => (
              <div key={stat.label} className="pulse">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section id="what-we-do" className="panel what-we-do">
        <div className="section-heading">
          <p className="eyebrow">What we do</p>
          <h2>Industries, services, platforms, and research that unlock adaptability.</h2>
        </div>
        <div className="grid five">
          {whatWeDoItems.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="panel">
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
              <a href="#contact">Request overview</a>
            </article>
          ))}
        </div>
      </section>

      <section id="industries" className="panel panel--alt">
        <div className="section-heading">
          <p className="eyebrow">Industries</p>
          <h2>Embedded support for complex, regulated domains.</h2>
        </div>
        <div className="grid four">
          {industries.map((industry) => (
            <article key={industry}>
              <h3>{industry}</h3>
              <p>Tailored roadmaps, compliance expertise, and delivery governance.</p>
            </article>
          ))}
        </div>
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

      <section id="news" className="panel panel--alt news">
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

      <section id="insights" className="panel">
        <div className="section-heading">
          <p className="eyebrow">Insights</p>
          <h2>Perspectives shaping the technology agenda.</h2>
        </div>
        <div className="grid three">
          {insights.map((insight) => (
            <article key={insight.title}>
              <h3>{insight.title}</h3>
              <p>{insight.copy}</p>
              <a href="#news">{insight.cta}</a>
            </article>
          ))}
        </div>
      </section>

      <section id="careers" className="panel careers">
        <div className="section-heading">
          <p className="eyebrow">Careers</p>
          <h2>Join the minds building responsible transformation.</h2>
        </div>
        <div className="careers__grid">
          <div>
            <h3>Global programs</h3>
            <p>
              Work across continents with client teams, innovation labs, and social impact initiatives
              backed by mentorship and conscious culture squads.
            </p>
          </div>
          <div>
            <h3>Growth tracks</h3>
            <p>
              Technical fellowship, leadership rotations, and continuous learning help you steer a
              purposeful career.
            </p>
          </div>
          <div className="careers__cta">
            <p>Craft your next opportunity</p>
            <a className="btn" href="#contact">
              View openings
            </a>
          </div>
        </div>
        <div className="careers__regions">
          <p className="eyebrow">Global locations</p>
          <div className="chip-grid">
            {careerRegions.map((region) => (
              <span key={region}>{region}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="panel panel--alt contact">
        <div className="section-heading">
          <p className="eyebrow">Get in touch</p>
          <h2>Connect with an Innovara strategist.</h2>
        </div>
        <div className="contact__grid">
          <article>
            <h3>Global HQ</h3>
            <p>
              360 Innovation Drive<br />
              Geneva, Switzerland<br />
              +41 22 555 0100
            </p>
            <p>partners@innovara.global</p>
          </article>
          <form onSubmit={handleSubmit}>
            <label>
              Full name
              <input required name="name" type="text" placeholder="Aria Patel" />
            </label>
            <label>
              Work email
              <input required name="email" type="email" placeholder="aria@enterprise.com" />
            </label>
            <label>
              Need help with
              <select name="topic">
                <option>Digital transformation</option>
                <option>AI & Automation</option>
                <option>Workforce strategy</option>
                <option>Security & resilience</option>
              </select>
            </label>
            <label>
              Brief message
              <textarea required name="message" rows={3} placeholder="Share your objectives..."></textarea>
            </label>
            <button type="submit" className="btn" disabled={formStatus === "sending"}>
              Submit request
            </button>
            {formStatus === "sending" && <p className="form-info">Sending message…</p>}
            {formStatus === "sent" && <p className="form-success">Message received. We will reply within one business day.</p>}
            {formStatus === "error" && <p className="form-error">Something went wrong. Please try again or email partners@innovara.global.</p>}
          </form>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Innovara. Trusted advisor for purpose-led technology.</p>
        <div className="footer__links">
          <a href="#">LinkedIn</a>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
