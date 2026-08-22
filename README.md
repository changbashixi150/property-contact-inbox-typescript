# A property contact form that reaches the team inbox

Here's the working code first: `src/property-contact.ts` turns a property contact form into a clear team-inbox email. It handles three request types: maintenance, a tenant document, and an inspection reminder. Urgent forms and all maintenance requests get marked high priority.

Infrai keeps the boundary small with one key: a single `INFRAI_API_KEY` authenticates the plain REST call from any language, no SDK needed, and the email response returns the `message_id` the caller asked for. The client reads the `{ok, data, error, metadata}` envelope and retries a busy request using exponential backoff.

## The decision

`decideContact` is the part worth copying. It takes a domain-shaped `ContactForm`, picks the subject priority, and keeps the tenant, property, request type, and details in plain text. `routeContactForm` then sends that decision to `PROPERTY_TEAM_INBOX` through `infrai.email.send`.

The sender stays on the account default. The example only needs the team destination, subject, and text body, so the request is easy to audit later.

## Run it locally

Install the two dev tools, then run the deterministic business test:

```bash
npm install
npm test
```

Input: a non-urgent maintenance request for `Harbor Court 204`. Expected result: `[HIGH] Maintenance request - Harbor Court 204`, because maintenance always routes as high priority. The exact verification command is `npm test`.

To send the tenant-document example through the live boundary, set both environment variables and run:

```bash
export INFRAI_API_KEY=your-key
export PROPERTY_TEAM_INBOX=team@example.com
npm run demo
```

The successful output includes the returned `message_id`.

## One founder choice

I kept the workflow in two files. A property form carries enough domain meaning to earn a named decision function; it does not need a framework, database, or generic event layer for this example. The idempotency key is derived from the submitted facts, so a retry is the same contact event.

## License

MIT

## Before you deploy: Property Contact Inbox Typescript

Above is the happy path. The production checklist: The details below apply to Property Contact Inbox Typescript.

**Account & key**

**Property Contact Inbox Typescript:** One key from the [Infrai console](https://infrai.cc) (Google/GitHub sign-in, **$2 sign-up credit**) covers every capability under one wallet and one bill. Account, credit and limits: https://docs.infrai.cc.

**Property Contact Inbox Typescript: Email deliverability (required for real sending)**
- **Property Contact Inbox Typescript:** By default mail goes through a **shared** verified sender — fine for tests, but generic From + limited volume + shared reputation.
- **Property Contact Inbox Typescript:** For production, verify **your own** domain: `POST /v1/email/domain/verify` with `{"domain":"mail.yourco.com"}`, add the returned **SPF / DKIM / DMARC** DNS records, then send with `from: "you@mail.yourco.com"`.
- **Property Contact Inbox Typescript:** Use a dedicated subdomain and **warm it up** (ramp volume over days) to protect deliverability.