# Zednova OS — Clinic Engine (Base44 / TanStack Start)

Zednova is a multi-tenant clinic automation platform: an agency space (CRM + demo generator) and one isolated console + website per clinic tenant.

## Architecture & Multi-Tenancy

**Spaces**

| Space | Routes | Access |
| --- | --- | --- |
| Agency | `/`, `/crm`, `/bookings`, `/admin` | Signed-in Base44 user with `role = admin` (`requireUser` + admin check on every server function) |
| Clinic website | `/c/{clinicSlug}` | Public (server-rendered from the database; `/demo/levantalo` redirects to `/c/levantalo`) |
| Clinic console | `/admin/{clinicSlug}` | Clinic PIN verified server-side against `Clinic.admin_pin` on every call |
| Demo simulator | `/admin/whatsapp-simulator?clinic={slug}` | Public, read-only sandbox (never writes to real records) |

**Data model (every tenant record carries `clinic_id`)**

- `Clinic` — the tenant: `slug`, `name`, `whatsapp_number`, `whatsapp_phone_id`, `status`, `subscription_status`, billing fields, `admin_pin` (never returned to clients).
- `SiteContent` — `clinic_id` + `section_key` (`brand`, `hero`, `offers`, `doctors`, `devices`, `results`, `visitors`, `reviews`, `why`, `faq`) + `content_json`. No clinic copy lives in JSX.
- `Service`, `Doctor`, `GalleryItem`, `FaqItem` — structured tenant content (synced when the matching section is saved, read by the bot).
- `Patient`, `Appointment` (`clinic_id`, `service_id`, `doctor_id`, `starts_at`, status, source), `MessageLog` (`clinic_id`, `channel`, `needs_human`, `human_takeover`, `meta_json`), `Conversation`.
- `AgencyLead` — agency-only pipeline (`new → contacted → demo_sent → meeting → paid`).
- `AutomationEvent` — every outbound event (`booking_created`, `booking_cancelled`, `needs_human`, `reminder_due`, …) logged and optionally forwarded to Make/n8n (`MAKE_WEBHOOK_URL`, `AUTOMATION_WEBHOOK_SECRET`).

**Single booking path** — `src/lib/clinic.server.js` → `createBooking()` is the only place appointments are written (website form, WhatsApp agent, ManyChat, webhooks). It normalizes the phone, validates availability with `checkSlotAvailable()` (working hours + clash check), upserts the `Patient`, writes the `Appointment`, logs the message and emits an `AutomationEvent`.

**AI isolation**

- `src/lib/ai.server.js` is the portable AI layer: direct Google Gemini (`GEMINI_API_KEY` from app secrets, `gemini-2.0-flash`, JSON-schema output) with the Base44 gateway as fallback.
- Clinic bot (`runClinicAgent`): knows only its clinic context (name, services, hours, address, available slots). Critical intents (cancel / confirm / price / location / hours / human / medical) are answered by rules first, everything else goes to the model. `sanitizeClinicReply()` drops any sentence mentioning internal tools or the agency; medical questions and staff requests set `needs_human = true` and `human_takeover = true`, pausing automation for that patient.
- Agency copilot (`runAgencyCopilot`): admin-only, reads `AgencyLead`, tenants and bookings; never reachable from a clinic page or the bot.

**Automation (15-minute workflow, Asia/Riyadh)** — `/api/whatsapp/reminders` runs four tenant-scoped flows: 24h reminder, no-show recovery, post-visit review request, cold-lead re-engagement (48h). Meta webhooks (`/api/public-routes/whatsapp-webhook`, `/api/public-routes/clinic-webhook`) verify `X-Hub-Signature-256` with `WHATSAPP_APP_SECRET` and resolve the tenant by `whatsapp_phone_id`, `?clinic=`, or the first active clinic.

**Adding a new clinic (no code)** — in `/crm` press «إنشاء ديمو جديد», fill the discovery form (name, logo, phone, WhatsApp, services, doctors, hours, PIN). `createClinicDemo` creates the `Clinic`, seeds the ten `SiteContent` sections, `Service` and `Doctor` rows, and returns `/c/{slug}` and `/admin/{slug}` immediately.

**Secrets** — `GEMINI_API_KEY`, `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_APP_SECRET`, `WHATSAPP_VERIFY_TOKEN`, `MC_SHARED_KEY`, `MAKE_WEBHOOK_URL`, `AUTOMATION_WEBHOOK_SECRET`. Not yet wired: Stripe billing (fields exist on `Clinic`) and per-staff role accounts.

## What is in the starter

| Route | File |
| --- | --- |
| `/` | `src/routes/index.jsx` — a placeholder home page, replaced by the app's own |

## Run locally

```bash
npm ci
base44 login   # one-time per machine
base44 link    # one-time per clone
base44 dev     # local backend + app together
```

## Build and publish

```bash
npm run build         # -> dist/client (assets) + dist/server (the Worker)
base44 deploy         # or publish from the Base44 builder
```

There is no `index.html`: the HTML document is rendered on the server from `src/routes/__root.jsx`. The build runs through the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), so dev and build both execute server code in `workerd`.

## How the pieces fit

- **Pages** are files in `src/routes/`. A route's `loader` runs on the server for a document request and in the browser for a client navigation; `Route.useLoaderData()` gives the component the resolved data.
- **Server functions** (in `src/lib/server-fns.js`, created with the first one) are RPCs created with `createServerFn`. `src/start.js` runs every one of them through `authMiddleware`, which sends the visitor's token along, so `context.getBase44()` returns a client acting as that visitor and entity access rules apply. `context.getBase44().asServiceRole` bypasses them, so use it only after authenticating the caller (`.middleware([requireUser])`) and checking they may access the records involved: server functions and server routes are public endpoints anyone can call with any input. See **Server Security** in `AGENTS.md`. Call it only in handlers that need Base44: it reads the platform headers, and a handler that never calls it works without them.
- **Secrets** are read in server code with `import { secrets } from "base44:runtime"` → `secrets.get("NAME")`, inside a handler. Never `process.env`.
- **Server routes** (`src/routes/api/*.js`) are raw HTTP endpoints for URLs something other than the app's own code requests (webhooks, downloads, feeds); the app's pages call server functions. Routes for callers without a Base44 login go under `src/routes/api/public-routes/`, the only prefix a Private app leaves open; one whose caller can prove itself (webhook, signed link) checks it with `verifyCaller` from `src/lib/auth-middleware.js`. `src/start.js` runs every request through `base44RequestMiddleware`, so their `server.handlers` receive the same `context.getBase44()` (`({ request, params, context }) => …`).
- **Server-only code** lives in `*.server.js` files (TanStack refuses to bundle them for the browser).
- **Auth** is resolved client-side after hydration (`useAuth()`); the server is anonymous on a document request, so give per-user pages `ssr: false`.
- **Sign-in and gated pages** are not wired in the starter: `src/components/auth/` holds the pages (login, register, password reset, MCP consent) and a login gate for `src/routes/_authed/`, to add when the app needs them. See **Adding Authentication** in `AGENTS.md`.
- **AI**: TanStack AI is installed and runs on the Base44 AI gateway, with no API key and usage billed to the app's AI credits. `gatewayModel(context.getBase44())` in `src/lib/ai.server.js` builds the adapter; `AGENTS.md` has a streaming chat example (a server function plus `useChat`).
- **Caching**: the platform caches only what a route opts into via `headers()` (`Cache-Control: public, s-maxage=…`). Everything else is served fresh.
