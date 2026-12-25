// AI WhatsApp receptionist for any clinic tenant.
// Pipeline: fast rules (critical intents) → AI understanding → deterministic action
// against the clinic's own records → sanitized reply. Never mentions internal tools.
import { runClinicAgent as aiAgent, sanitizeClinicReply } from "@/lib/ai.server";
import {
  availableSlots,
  clinicAppointments,
  createBooking,
  loadClinicContext,
  normalizePhone,
  phoneVariants,
  slotLabel,
  upcomingFrom,
} from "@/lib/clinic.server";
import { deliverMessage, logInbound } from "@/lib/whatsapp-outbox.server";
import { recordEvent } from "@/lib/automation.server";
import { isDemoPhone } from "@/lib/demoPhone";

export { normalizePhone };

const HUMAN_RE = /(موظف|موظفه|موظفة|بشري|شكوى|شكوي|مسؤول|مسئول|ادير|من يدير|من انتم|وش هذا النظام|اي نظام|التقني)/i;
const MEDICAL_RE = /(الم|ألم|ورم|نزيف|حساسيه|حساسية|التهاب|تشخيص|دواء|حامل|مرض|علاج)/i;
const CANCEL_RE = /(الغاء|إلغاء|الغي|ألغي|الغيه|cancel)/i;
const RESCHEDULE_RE = /(تاجيل|تأجيل|اجل موعد|أجل موعد|اغير|أغير|موعد ثاني|reschedule|postpone)/i;
const CONFIRM_RE = /(^|\s)(تاكيد|تأكيد|اكد|أكد|نعم|ايوه|أيوه|موافق|تم|ok|okay|yes)(\s|$)/i;
const PRICE_RE = /(سعر|السعر|بكم|كم يكلف|تكلفه|تكلفة|price|cost|كم حق)/i;
const LOCATION_RE = /(موقع|الموقع|وين|العنوان|عنوان|address|location|خريطه|خريطة)/i;
const HOURS_RE = /(دوام|الدوام|ساعات|أوقات|اوقات|متى تفتح|متى تسكر|hours)/i;
const GREET_RE = /^(هلا|مرحبا|السلام|سلام|اهلا|أهلا|hi|hello|hey)(\s|$)/i;
const BOOK_RE = /(احجز|أحجز|ابغى موعد|أبغى موعد|ابي موعد|أبي موعد|حجز|موعد جديد|book)/i;

const FALLBACK_REPLY = "أبشر، وصلتنا رسالتك وفريق العيادة بيرد عليك في أقرب وقت.";
const HUMAN_REPLY = "أبشر، حوّلتك لموظف من فريق العيادة وبيرد عليك في أقرب وقت.";
const GREET_REPLY = (name) => `هلا بك 👋 حياك الله في ${name}. كيف أقدر أخدمك؟`;

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const latinDigits = (v) => String(v || "").replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)));

function parseTime24(raw) {
  const s = latinDigits(raw).trim();
  if (!s) return "";
  const isPm = /مساء|عصر|ليل|م\b/.test(s);
  const isAm = /صباح/.test(s);
  const full = s.match(/(\d{1,2})\s*[:.]\s*(\d{2})/);
  let h;
  let mi = 0;
  if (full) {
    h = Number(full[1]);
    mi = Number(full[2]);
  } else {
    const bare = s.match(/^(\d{1,2})$/);
    if (!bare) return "";
    h = Number(bare[1]);
  }
  if (isPm && h < 12) h += 12;
  if (isAm && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`;
}

// Matches the AI's chosen slot against the real available list.
function matchSlot(slots, raw) {
  const s = latinDigits(raw).trim();
  if (!s) return null;
  const time = parseTime24(s);
  const iso = s.match(/\d{4}-\d{2}-\d{2}/);
  if (iso) {
    const hit = slots.find((x) => x.date === iso[0] && (!time || x.time === time));
    if (hit) return hit;
    if (time) {
      const byDate = slots.find((x) => x.date === iso[0]);
      if (byDate) return byDate;
    }
  }
  const indexMatch = s.match(/^(\d)\s*\)/);
  if (indexMatch) {
    const hit = slots[Number(indexMatch[1]) - 1];
    if (hit) return hit;
  }
  if (time) {
    const byTime = slots.filter((x) => x.time === time);
    if (byTime.length === 1) return byTime[0];
    if (byTime.length > 1) return byTime[0];
  }
  const dayNum = s.match(/\b(\d{1,2})\b/);
  if (dayNum) {
    const hit = slots.find((x) => x.label.includes(` ${dayNum[1]} `));
    if (hit) return hit;
  }
  return null;
}

async function recentMessages(svc, clinicId, phone) {
  const page = await svc.entities.MessageLog.filter(
    { clinic_id: clinicId, phone: { $in: phoneVariants(phone) } },
    { sort: "-created_date", limit: 10 },
  );
  const rows = Array.isArray(page) ? page : page.items || [];
  return rows.reverse();
}

async function hasHumanTakeover(svc, clinicId, phone) {
  const page = await svc.entities.MessageLog.filter(
    { clinic_id: clinicId, phone: { $in: phoneVariants(phone) }, human_takeover: true },
    { sort: "-created_date", limit: 1 },
  );
  const rows = Array.isArray(page) ? page : page.items || [];
  if (!rows.length) return false;
  // Takeover is released once the clinic sends a manual reply after it.
  const last = rows[0];
  return Boolean(last.human_takeover);
}

export async function runClinicAgent(
  svc,
  { clinic, phone: rawPhone, body: rawBody, name = "", sandbox = false, history = [], channel = "whatsapp" },
) {
  const phone = normalizePhone(rawPhone);
  const text = String(rawBody || "").trim();
  if (!phone || !text) return { replies: [], intent: "empty", appointmentId: "", needs_human: false };
  if (!clinic?.id) return { replies: [], intent: "no_clinic", appointmentId: "", needs_human: false };
  const dryRun = sandbox || isDemoPhone(phone);

  const ctx = await loadClinicContext(svc, clinic);
  const mine = await clinicAppointments(svc, clinic.id, { phone });
  const upcoming = upcomingFrom(mine);
  const slots = await availableSlots(svc, clinic.id, { excludeId: upcoming?.id || "" });

  const finish = async (replyText, finalIntent, logStatus = "replied", opts = {}) => {
    const clean = sanitizeClinicReply(replyText, { clinicName: ctx.nameAr }).text;
    if (!dryRun) {
      await logInbound(svc, {
        clinic_id: clinic.id,
        phone,
        body: text,
        intent: finalIntent,
        status: logStatus,
        appointmentId: opts.appointmentId || "",
        channel,
        needs_human: Boolean(opts.needsHuman),
        human_takeover: Boolean(opts.needsHuman),
        meta: { slug: clinic.slug },
      });
      if (!opts.noReply) {
        await deliverMessage(svc, {
          clinic_id: clinic.id,
          phone,
          body: clean,
          intent: finalIntent,
          appointmentId: opts.appointmentId || "",
          channel,
        });
      }
    }
    return {
      replies: opts.noReply ? [] : [clean],
      intent: finalIntent,
      appointmentId: opts.appointmentId || "",
      needs_human: Boolean(opts.needsHuman),
    };
  };

  const escalate = async () => {
    if (!dryRun) {
      await svc.entities.Conversation.create({
        clinic_id: clinic.id,
        phone,
        patient_name: name || "",
        stage: "needs_human",
        intent: "human",
      }).catch(() => null);
      await recordEvent(svc, {
        clinic_id: clinic.id,
        event: "needs_human",
        payload: { phone, slug: clinic.slug },
      });
    }
    return finish(HUMAN_REPLY, "human", "needs_human", { needsHuman: true });
  };

  const slotsList = slots.length ? slots.map((s, i) => `${i + 1}) ${slotLabel(s)}`).join("\n") : "";
  const confirmText = (appt, verb) =>
    `${verb}\nالخدمة: ${appt.service || "—"}\nالموعد: ${slotLabel(appt)}\nالحالة: بانتظار تأكيد العيادة\nالعنوان: ${ctx.addressAr || ""}`;

  // --- 1) rules-first: critical intents never wait for the AI ---
  if (HUMAN_RE.test(text) || MEDICAL_RE.test(text)) return escalate();

  if (CANCEL_RE.test(text) && upcoming) {
    if (dryRun) return finish("تم إلغاء موعدك ✅", "cancel");
    const updated = await svc.entities.Appointment.update(upcoming.id, { status: "cancelled" });
    await recordEvent(svc, {
      clinic_id: clinic.id,
      event: "booking_cancelled",
      payload: { appointment_id: upcoming.id, phone },
    });
    return finish(
      `تم إلغاء موعدك ✅\nالخدمة: ${updated.service || "—"}\nالموعد: ${slotLabel(updated)}\nإذا تبغى تحجز موعد جديد اكتب لنا.`,
      "cancel",
      "replied",
      { appointmentId: upcoming.id },
    );
  }

  if (CONFIRM_RE.test(text) && upcoming) {
    if (dryRun) return finish("تم تأكيد موعدك ✅", "confirm");
    const updated = await svc.entities.Appointment.update(upcoming.id, { status: "confirmed" });
    return finish(`تم تأكيد موعدك ✅\nالموعد: ${slotLabel(updated)}\nنشوفك في ${ctx.nameAr}.`, "confirm", "replied", {
      appointmentId: upcoming.id,
    });
  }

  if (PRICE_RE.test(text)) {
    return finish(
      `الأسعار تختلف حسب الخدمة والحالة، وفريق العيادة في ${ctx.nameAr} يوضح لك السعر النهائي قبل الموعد.\nتحب أحجز لك موعد استشارة؟`,
      "info",
    );
  }

  if (LOCATION_RE.test(text)) {
    return finish(
      `موقعنا: ${ctx.addressAr || ctx.nameAr}\n${ctx.mapUrl ? `رابط الموقع على الخريطة:\n${ctx.mapUrl}\n` : ""}تحب أحجز لك موعد؟`,
      "info",
    );
  }

  if (HOURS_RE.test(text)) {
    return finish(`دوامنا:\n${ctx.hoursAr.join("\n") || "—"}\nتحب أحجز لك موعد؟`, "info");
  }

  if (GREET_RE.test(text) && !BOOK_RE.test(text)) {
    return finish(GREET_REPLY(ctx.nameAr), "info");
  }

  // --- 2) free understanding through the isolated clinic agent ---
  const past = dryRun
    ? (Array.isArray(history) ? history : []).slice(-8)
    : await recentMessages(svc, clinic.id, phone);
  const messages = [...past, { direction: "in", body: text }];

  let ai;
  try {
    ai = await aiAgent({ svc, clinicContext: ctx, messages, availableSlots: slots });
  } catch (error) {
    console.log("clinic agent ai error:", String(error?.message || error));
    return finish(FALLBACK_REPLY, "needs_human", "needs_human", { needsHuman: true });
  }

  if (ai.needs_human || ai.intent === "human") return escalate();

  if (ai.intent === "cancel" && upcoming) {
    if (dryRun) return finish("تم إلغاء موعدك ✅", "cancel");
    const updated = await svc.entities.Appointment.update(upcoming.id, { status: "cancelled" });
    await recordEvent(svc, {
      clinic_id: clinic.id,
      event: "booking_cancelled",
      payload: { appointment_id: upcoming.id, phone },
    });
    return finish(`تم إلغاء موعدك ✅\nالموعد: ${slotLabel(updated)}`, "cancel", "replied", {
      appointmentId: upcoming.id,
    });
  }

  if ((ai.intent === "reschedule" || ai.intent === "book") && slots.length) {
    const slot = matchSlot(slots, ai.preferred_time || text);
    const service = ai.service || upcoming?.service || "";
    if (!slot) {
      return finish(
        `أكيد، هذي أقرب المواعيد المتاحة:\n${slotsList}\nاكتب لي رقم الموعد اللي يناسبك.`,
        ai.intent,
      );
    }
    if (dryRun) {
      return finish(
        `أكيد، متاح موعد ${service || ""} ${slotLabel(slot)}. يناسبك؟\n\nالموعد: ${slotLabel(slot)}\n(وضع تجريبي — لم يُحفظ الحجز)`,
        ai.intent,
      );
    }
    if (ai.intent === "reschedule" && upcoming) {
      const res = await createBooking(svc, {
        clinic,
        phone,
        name,
        service,
        date: slot.date,
        time: slot.time,
        source: "whatsapp",
        channel,
        rescheduleId: upcoming.id,
      });
      if (!res.ok) return finish(`ما قدرنا نأجل: ${res.error}. تحب نعرض لك مواعيد ثانية؟`, "reschedule");
      return finish(confirmText(res.appointment, "تم تأجيل موعدك ✅"), "reschedule", "replied", {
        appointmentId: res.appointment.id,
      });
    }
    const res = await createBooking(svc, {
      clinic,
      phone,
      name: name || "مريض واتساب",
      service,
      date: slot.date,
      time: slot.time,
      source: "whatsapp",
      channel,
    });
    if (!res.ok) return finish(`ما قدرنا نحجز: ${res.error}. تحب نعرض لك مواعيد ثانية؟`, "book");
    return finish(confirmText(res.appointment, "تم حجز موعدك ✅"), "book", "replied", {
      appointmentId: res.appointment.id,
    });
  }

  if (ai.intent === "book" && !slots.length) {
    return finish(
      "أبشر، ما فيه مواعيد متاحة حالياً. فريق العيادة يتواصل معك لترتيب موعد يناسبك.",
      "book",
    );
  }

  return finish(ai.reply_text || "أبشر، كيف أقدر أخدمك؟", ai.intent || "other");
}