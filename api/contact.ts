import { createTransport } from "nodemailer";
import type { Transporter } from "nodemailer";
import type { IncomingMessage, ServerResponse } from "http";

const smtpUrl = process.env.CONTACT_SMTP_URL;
const teamEmail = process.env.CONTACT_TEAM_EMAIL ?? "partners@innovara.global";
const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "noreply@innovara.global";

let transporter: Transporter | null = null;
if (smtpUrl) {
  try {
    transporter = createTransport(smtpUrl);
  } catch (error) {
    console.error("Unable to configure SMTP transporter", error);
  }
}

function parseBody(req: IncomingMessage) {
  return new Promise<any>((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      if (!body) {
        return resolve({});
      }
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    return res.end("Method not allowed");
  }

  try {
    const body = await parseBody(req);
    const { name, email, topic, message } = body ?? {};

    if (!name || !email || !message) {
      res.statusCode = 422;
      return res.end(JSON.stringify({ error: "name, email and message are required" }));
    }

    const mail = {
      from: `${name} <${email}>`,
      to: teamEmail,
      subject: `Innovara inquiry · ${topic ?? "General"}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic ?? "General"}\n\n${message}`,
    };

    if (transporter) {
      await transporter.sendMail({ ...mail, from: fromEmail });
    } else {
      console.warn("CONTACT_SMTP_URL is not configured. Falling back to no-email mode.", mail);
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ status: "ok" }));
  } catch (error) {
    console.error("Contact form error", error);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ error: "unable to send message" }));
  }
}
