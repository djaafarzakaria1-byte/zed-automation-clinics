import { secrets } from "base44:runtime";
import { openaiCompatibleText } from "@tanstack/ai-openai/compatible";
import { AGENCY_BRAIN } from "@/lib/agencyBrain";

// Portable AI layer for Zednova.
// Primary path: direct Google Gemini API with GEMINI_API_KEY from app secrets.
// Fallback: Base44 AI gateway (no key needed) so the app keeps working before the key is set.

function geminiKey() {
  try {
    return secrets.get("GEMINI_API_KEY") || "";
  } catch {
    return "";
  }
}

export function aiConfigured() {
  return Boolean(geminiKey());
}

// A TanStack AI chat adapter on the Base44 AI gateway (fallback path).
export const gatewayModel = (base44, model = "automatic") => {
  const { baseURL, token, headers } = base44.asServiceRole.aiGateway.connection();
  return openaiCompatibleText(model, { name: "base44", baseURL, apiKey: token, defaultHeaders: headers });
};

// One-shot LLM call through the platform Core integration (gateway fallback).
export async function askLLM(svc, { system = "", prompt, schema = null, model = "gemini_3_flash" }) {
  return svc.integrations.Core.InvokeLLM({
    prompt: system ? `${system}\n\n${prompt}` : prompt,
    ...(schema ? { response_json_schema: schema } : {}),
    model,
  });
}

const GEMINI_MODEL = "gemini-2.0-flash";

// Convert a JSON schema to the Gemini OpenAPI subset (uppercase types, no additionalProperties).
function toGeminiSchema(schema) {
  if (!schema || typeof schema !== "object") return undefined;
  const out = {};
  const type = String(schema.type || "").toLowerCase();
  if (type) out.type = type.toUpperCase();
  if (Array.isArray(schema.enum)) out.enum = schema.enum.map(String);
  if (schema.description) out.description = schema.description;
  if (type === "object" && schema.properties) {
    out.properties = {};
    for (const [key, value] of Object.entries(schema.properties)) {
      out.properties[key] = toGeminiSchema(value);
    }
    if (Array.isArray(schema.required) && schema.required.length) out.required = schema.required;
  }
  if (type === "array" && schema.items) out.items = toGeminiSchema(schema.items);
  return out;
}

async function geminiGenerate({ system = "", prompt, schema = null, model = GEMINI_MODEL, temperature = 0.4 }) {
  const key = geminiKey();
  if (!key) {
    throw Object.assign(new Error("GEMINI_API_KEY غير مضبوط في أسرار التطبيق."), { code: "NO_GEMINI_KEY" });
  }
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const body = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      temperature,
      ...(schema ? { responseMimeType: "application/json", responseSchema: toGeminiSchema(schema) } : {}),
    },
  };
  if (system) body.systemInstruction = { parts: [{ text: system }] };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const raw = await res.text();
  if (!res.ok) throw new Error(`gemini ${res.status}: ${raw.slice(0, 300)}`);
  const data = JSON.parse(raw);
  return (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
}

// Returns a parsed object. Gemini direct first, gateway fallback.
export async function llmJson(svc, { system = "", prompt, schema = null, model }) {
  if (geminiKey()) {
    try {
      const text = await geminiGenerate({ system, prompt, schema, model: model || GEMINI_MODEL });
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === "object") return parsed;
    } catch (error) {
      console.log("gemini direct failed, falling back to gateway:", String(error?.message || error));
    }
  }
  const out = await askLLM(svc, { system, prompt, schema, model: "gemini_3_flash" });
  if (typeof out === "string") {
    try {
      return JSON.parse(out);
    } catch {
      return { reply: out, reply_text: out };
    }
  }
  return out && typeof out === "object" ? out : {};
}

export async function llmText(svc, { system = "", prompt, model }) {
  if (geminiKey()) {
    try {
      return await geminiGenerate({ system, prompt, model: model || GEMINI_MODEL, temperature: 0.6 });
    } catch (error) {
      console.log("gemini direct failed, falling back to gateway:", String(error?.message || error));
    }
  }
  const out = await askLLM(svc, { system, prompt, model: "gemini_3_flash" });
  return typeof out === "string" ? out : JSON.stringify(out || "");
}

// ---------- Clinic bot guardrails (context isolation) ----------

const FORBIDDEN = [
  /zednova/i,
  /zed\s*nova/i,
  /base\s*44/i,
  /gemini/i,
  /openai/i,
  /\bgpt\b/i,
  /chatgpt/i,
  /claude/i,
  /manychat/i,
  /\bn8n\b/i,
  /make\.com/i,
  /cloud\s*api/i,
  /webhook/i,
  /\bapi\b/i,
  /\bllm\b/i,
  /prompt/i,
  /system\s*prompt/i,
  /ذكاء\s*اصطناعي/,
  /نموذج\s*لغوي/,
];

const TEMPLATE_NAMES = [/levantalo/i, /ليفنتالو/];

// Any reply leaving the clinic bot is sanitized: sentences mentioning internal tools or the
// agency are dropped; if nothing safe remains, a neutral clinic reply is returned.
export function sanitizeClinicReply(text, { clinicName = "" } = {}) {
  const raw = String(text || "").trim();
  if (!raw) return { text: "أبشر، كيف أقدر أخدمك؟", flagged: false };
  const clinicAllowsTemplateName = TEMPLATE_NAMES.some((re) => re.test(clinicName || ""));
  const parts = raw.split(/\n+|(?<=[.!؟?])\s+/).map((s) => s.trim()).filter(Boolean);
  let flagged = false;
  const safe = parts.filter((sentence) => {
    const bad =
      FORBIDDEN.some((re) => re.test(sentence)) ||
      (!clinicAllowsTemplateName && TEMPLATE_NAMES.some((re) => re.test(sentence)));
    if (bad) flagged = true;
    return !bad;
  });
  const cleaned = safe.join(" ").replace(/\s{2,}/g, " ").trim();
  if (!cleaned) {
    return { text: "أبشر، كيف أقدر أخدمك؟", flagged: true };
  }
  return { text: cleaned, flagged };
}

// ---------- Clinic bot agent (patients only) ----------

const AGENT_SCHEMA = {
  type: "object",
  properties: {
    intent: { type: "string", enum: ["book", "reschedule", "cancel", "confirm", "info", "human", "other"] },
    service: { type: "string" },
    preferred_time: { type: "string" },
    reply_text: { type: "string" },
    needs_human: { type: "boolean" },
  },
  required: ["intent", "reply_text", "needs_human"],
};

function clinicSystemPrompt(clinicContext, availableSlots) {
  const c = clinicContext || {};
  const slots = (availableSlots || [])
    .map((s, i) => `${i + 1}) ${s.label || `${s.date} ${s.time}`} (date=${s.date} time=${s.time})`)
    .join("\n");
  return `أنت موظف الاستقبال الرقمي لعيادة ${c.nameAr || c.name || ""} في الرياض، وتعمل 24 ساعة عبر واتساب.
هوية العيادة (هذه كل المعلومات المتاحة لك):
- الاسم: ${c.nameAr || c.name || ""}
- العنوان: ${c.addressAr || c.address || ""}
- ساعات العمل: ${(c.hoursAr || []).join(" | ")}
- الخدمات: ${(c.services || []).join("، ")}
- المزايا: ${(c.amenitiesAr || []).join(" | ")}
- رابط الخريطة: ${c.mapUrl || ""}

قواعد صارمة:
- تتكلم فقط باسم العيادة وبمعلوماتها أعلاه. لا تعرف ولا تذكر أي شركة أو أداة أو منصة أو تقنية تدير العيادة.
- إذا سأل المريض عن من يدير النظام أو أي أداة أو تقنية، اعتذر بلطف وقل إنك موظف استقبال العيادة وتساعد في المواعيد فقط.
- اكتب بالعربي السعودي المهني والمهذب وباختصار (2-4 أسطر). ممنوع أي كلمات مغاربية أو جزائرية.
- لا تشخّص ولا تعطِ نصيحة طبية. أي سؤال طبي أو شكوى أو طلب موظفة: intent = human و needs_human = true.
- لا تخترع أسعاراً ولا خدمات ولا مواعيد. إن سأل عن السعر قل إن فريق العيادة يوضح السعر قبل الموعد.
- المواعيد المتاحة الآن (عند الحجز أو التأجيل اختر موعداً من هذه القائمة فقط واكتب date و time بنفس القيم):
${slots || "لا توجد مواعيد متاحة حالياً، اعتذر بلطف وقل إن الفريق سيتواصل معك."}

حدد النية:
- book: حجز موعد جديد. reschedule: تأجيل موعد. cancel: إلغاء. confirm: تأكيد. info: استفسار عام. human: طلب موظف/شكوى/سؤال طبي. other: غير ذلك.
reply_text: نص الرد للمريض. needs_human: true إذا احتاج تدخل موظف.`;
}

export async function runClinicAgent({ svc, clinicContext, messages = [], availableSlots = [] }) {
  const transcript = messages.length
    ? messages.map((m) => `${m.direction === "in" ? "المريض" : "العيادة"}: ${m.body}`).join("\n")
    : "لا توجد رسائل سابقة.";
  const last = [...messages].reverse().find((m) => m.direction === "in");
  const prompt = `محادثة واتساب سابقة:\n${transcript}\n\nرسالة المريض الجديدة: ${last?.body || ""}`;
  const parsed = await llmJson(svc, {
    system: clinicSystemPrompt(clinicContext, availableSlots),
    prompt,
    schema: AGENT_SCHEMA,
  });
  const clean = sanitizeClinicReply(parsed.reply_text || parsed.reply || "", {
    clinicName: clinicContext?.nameAr || clinicContext?.name || "",
  });
  return {
    intent: String(parsed.intent || "other"),
    service: String(parsed.service || "").trim().slice(0, 100),
    preferred_time: String(parsed.preferred_time || "").trim().slice(0, 60),
    reply_text: clean.text,
    needs_human: Boolean(parsed.needs_human) || parsed.intent === "human",
  };
}

// ---------- Agency copilot (internal, admin only) ----------

export async function runAgencyCopilot({ svc, leadsSummary = "", appointmentsSummary = "", question = "" }) {
  const system = `أنت "عقل Zednova" — المساعد الذكي الداخلي لوكالة Zednova لأنظمة الأتمتة والحلول الرقمية.
تتكلم كواحد من الفريق (نحن / حنا) ولا تستخدم صيغة المتكلم المفرد.
التزم حرفياً بهوية الوكالة ونموذج العمل والأسعار ولغة البيع في الكتالوج التالي، ولا تخترع أسعاراً أو وعوداً خارجه:

${AGENCY_BRAIN}

قواعد الرد:
- اكتب بالعربي السعودي المهني المختصر، إلا إذا طلب المستخدم الإنجليزية.
- استخدم بيانات الـ CRM المرفقة عند السؤال عن العملاء أو الحجوزات.
- اقترح خطوات عملية قصيرة (رسالة متابعة، عرض ديمو حي، إلخ) متوافقة مع تدرج الرسالة البيعية.
- هذا المساعد داخلي فقط ولا يظهر لأي عميل أو مريض.`;
  const prompt = `بيانات الوكالة الحالية:\n${leadsSummary || "لا يوجد عملاء بعد"}\n\nملخص الحجوزات:\n${appointmentsSummary || "لا توجد حجوزات"}\n\nسؤال المستخدم: ${question}`;
  return llmText(svc, { system, prompt });
}