import assert from "node:assert/strict";
import { decideContact, type ContactForm } from "./property-contact";

const input: ContactForm = {
  tenantName: "Mina Chen",
  tenantEmail: "mina@example.com",
  property: "Harbor Court 204",
  request: "maintenance",
  details: "Water is leaking under the kitchen sink.",
  urgent: false,
};

const decision = decideContact(input);
assert.equal(decision.priority, "high");
assert.equal(decision.subject, "[HIGH] Maintenance request - Harbor Court 204");
assert.match(decision.text, /Water is leaking under the kitchen sink/);
console.log("property decision passed");
