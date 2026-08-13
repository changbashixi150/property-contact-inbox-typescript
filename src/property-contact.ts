import { sendEmail, type SentEmail } from "./infrai-email";

export type ContactForm = {
  tenantName: string;
  tenantEmail: string;
  property: string;
  request: "maintenance" | "tenant-document" | "inspection-reminder";
  details: string;
  urgent: boolean;
};

export type ContactDecision = {
  subject: string;
  text: string;
  priority: "normal" | "high";
};

export function decideContact(form: ContactForm): ContactDecision {
  const labels = {
    maintenance: "Maintenance request",
    "tenant-document": "Tenant document",
    "inspection-reminder": "Inspection reminder",
  } as const;
  const priority = form.urgent || form.request === "maintenance" ? "high" : "normal";
  return {
    subject: `[${priority.toUpperCase()}] ${labels[form.request]} - ${form.property}`,
    priority,
    text: [
      `Tenant: ${form.tenantName} <${form.tenantEmail}>`,
      `Property: ${form.property}`,
      `Request: ${labels[form.request]}`,
      `Urgent: ${form.urgent ? "yes" : "no"}`,
      `Details: ${form.details}`,
    ].join("\n"),
  };
}

export async function routeContactForm(
  form: ContactForm,
  teamInbox: string,
): Promise<SentEmail> {
  const decision = decideContact(form);
  // The business boundary maps directly to infrai.email.send.
  return sendEmail(
    { to: teamInbox, subject: decision.subject, body: decision.text },
    `property-contact:${form.tenantEmail}:${form.property}:${form.request}:${form.details}`,
  );
}
