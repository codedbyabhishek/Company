import { FormEvent, useState } from "react";
import { contactChannels } from "../content";

export default function ContactPage() {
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
        headers: { "Content-Type": "application/json" },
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
    <section className="panel panel--alt contact">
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
      <div className="section-highlight">
        <h3>Other contact paths</h3>
        <div className="grid three">
          {contactChannels.map((channel) => (
            <article key={channel.title}>
              <h4>{channel.title}</h4>
              <p>{channel.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
