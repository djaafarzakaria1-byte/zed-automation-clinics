import { createFileRoute } from "@tanstack/react-router";
import { extractMessages, handleInbound, validMetaSignature, verifyToken } from "@/lib/wa-inbound.server";

// Meta Cloud API webhook: verification (GET) + inbound messages (POST, signature-verified).
export const Route = createFileRoute("/api/public-routes/whatsapp-webhook")({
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
          return Response.json({ error: "invalid payload" }, { status: 400 });
        }
        const svc = context.getBase44().asServiceRole;
        const { phoneNumberId, clinicSlug } = extractMessages(payload);
        await handleInbound(svc, { payload, phoneNumberId, clinicSlug, channel: "whatsapp" });
        return Response.json({ messaging_product: "whatsapp", received: 1 });
      },
    },
  },
});