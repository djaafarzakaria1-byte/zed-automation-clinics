import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { LEVANTALO_CLINIC_KEY, LEVANTALO_LEGACY_CLINIC, LEVANTALO_PASSWORD } from "@/lib/levantaloAuth";

const STATUSES = ["pending", "confirmed", "completed", "cancelled", "no_show"];
const CLINIC_KEYS = [LEVANTALO_CLINIC_KEY, LEVANTALO_LEGACY_CLINIC];

function requireClinic(password) {
  if (password !== LEVANTALO_PASSWORD) {
    const err = new Error("unauthorized");
    err.status = 401;
    throw err;
  }
}

// Clinic dashboard bookings: only this clinic's appointments, never other clinics or agency data.
export const listClinicAppointments = createServerFn({ method: "POST" })
  .validator(z.object({ password: z.string().max(80) }))
  .handler(async ({ data, context }) => {
    requireClinic(data.password);
    const svc = context.getBase44().asServiceRole;
    const page = await svc.entities.Appointment.filter(
      { clinic: { $in: CLINIC_KEYS } },
      { sort: "date", limit: 300 },
    );
    const rows = Array.isArray(page) ? page : page.items || [];
    return rows.sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
  });

export const updateClinicAppointmentStatus = createServerFn({ method: "POST" })
  .validator(
    z.object({
      password: z.string().max(80),
      id: z.string().min(1).max(80),
      status: z.enum(STATUSES),
    }),
  )
  .handler(async ({ data, context }) => {
    requireClinic(data.password);
    const svc = context.getBase44().asServiceRole;
    const appt = await svc.entities.Appointment.get(data.id);
    if (!appt || !CLINIC_KEYS.includes(appt.clinic)) {
      const err = new Error("not_found");
      err.status = 404;
      throw err;
    }
    return svc.entities.Appointment.update(data.id, { status: data.status });
  });