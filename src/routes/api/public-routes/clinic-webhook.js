import { createFileRoute } from "@tanstack/react-router";
import { extractMessages, handleInbound, validMetaSignature, verifyToken } from "@/lib/wa-inbound.server";

// Clinic webhook: Meta Cloud API payloads or simple JSON { phone, message, name, clinic }.
// Pick the clinic with ?clinic={slug} or the payload's clinic field.
export const Route = createFileRoute("/api/public-routes/clinic-webhook")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const mode = url.searchParams.get("hub.mode");
        const token = url.searchParams.get("hub.verify_token");
        const challenge = url.searchParams.get("hub.challenge") || "";
        const expected = verifyToken();
        if (mode === "subscribe" && expected && token === expected) {
          return new Response(challenge, { status: 200, headers: { "content-type": "text/plain" } });
        }
        return new Response("forbidden", { status: 403 });
      },

      POST: async ({ request, context }) => {
        const rawBody = await request.text();
        if (!(await validMetaSignature(request, rawBody))) {
          return Response.json({ error: "invalid signature" }, { status: 401 });
        }
        let payload;
        try {
          payload = JSON.parse(rawBody);
        } catch {
          return Response.json({ ok: false, error: "invalid payload" }, { status: 400 });
        }
        const url = new URL(request.url);
        const svc = context.getBase44().asServiceRole;
        const { phoneNumberId, clinicSlug } = extractMessages(payload);
        const result = await handleInbound(svc, {
          payload,
          phoneNumberId,
          clinicSlug: url.searchParams.get("clinic") || clinicSlug,
          channel: "whatsapp",
        });
        const isMeta = Array.isArray(payload?.entry);
        return Response.json(
          isMeta
            ? { messaging_product: "whatsapp", received: result.received }
            : { ok: true, received: result.received, replies: result.replies },
        );
      },
    },
  },
});