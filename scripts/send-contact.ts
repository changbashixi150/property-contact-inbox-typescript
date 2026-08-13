import { routeContactForm } from "../src/property-contact";

const inbox = process.env.PROPERTY_TEAM_INBOX;
if (!inbox) throw new Error("PROPERTY_TEAM_INBOX is required");

const result = await routeContactForm(
  {
    tenantName: "Mina Chen",
    tenantEmail: "mina@example.com",
    property: "Harbor Court 204",
    request: "tenant-document",
    details: "Lease renewal document attached for review.",
    urgent: false,
  },
  inbox,
);
console.log(`sent property contact message ${result.message_id}`);
