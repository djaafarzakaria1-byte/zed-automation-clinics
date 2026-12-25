import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

function requireAdmin(context) {
  if (context.user?.role !== "admin") {
    const err = new Error("forbidden");
    err.status = 403;
    throw err;
  }
}

// Agency landing page content (hero / prices / features) — admin only.
export const saveSiteContent = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ key: z.string().max(40), value: z.any() }))
  .handler(async ({ data, context }) => {
    requireAdmin(context);
    const svc = context.getBase44().asServiceRole;
    const found = await svc.entities.SiteContent.filter({ key: data.key }, { limit: 1 });
    const existing = Array.isArray(found) ? found[0] : found?.items?.[0];
    if (existing) return svc.entities.SiteContent.update(existing.id, { value: data.value });
    return svc.entities.SiteContent.create({ key: data.key, section_key: data.key, value: data.value });
  });

// Agency copilot (signed-in agency admin only; never exposed to clinics or patients).
export const askAgencyAssistant = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ question: z.string().min(2).max(600) }))
  .handler(async ({ data, context }) => {
    requireAdmin(context);
    const { askAgencyBrain } = await import("@/lib/agency-ai.server");
    const answer = await askAgencyBrain(context.getBase44().asServiceRole, data.question);
    return { answer: String(answer || "").trim() };
  });