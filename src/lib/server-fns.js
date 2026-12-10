import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { CLINIC_PASSWORD } from "@/lib/clinicAuth";

export const saveSiteContent = createServerFn({ method: "POST" })
  .validator(z.object({ password: z.string().max(80), key: z.string().max(40), value: z.any() }))
  .handler(async ({ data, context }) => {
    if (data.password !== CLINIC_PASSWORD) {
      const err = new Error("unauthorized");
      err.status = 401;
      throw err;
    }
    const svc = context.getBase44().asServiceRole;
    const found = await svc.entities.SiteContent.filter({ key: data.key });
    const existing = Array.isArray(found) ? found[0] : found?.items?.[0];
    if (existing) return svc.entities.SiteContent.update(existing.id, { value: data.value });
    return svc.entities.SiteContent.create({ key: data.key, value: data.value });
  });