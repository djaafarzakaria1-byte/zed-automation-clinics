import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Bot, Loader2, RotateCcw, Send, Sparkles } from "lucide-react";
import ChatBubble from "@/components/whatsapp/ChatBubble";
import { clinicAgentStatus, simulateClinicAgent, simulateClinicDemo } from "@/lib/clinic-fns";
import { clinicPin } from "@/lib/clinicAuth";

const CHIPS = [
  "أبغى أحجز ليزر",
  "كم السعر؟",
  "وين موقعكم؟",
  "متى دوامكم؟",
  "أبغى ألغي موعدي",
  "أبغى موظف",
];

const ADMIN_PHONE = "966500000000";

function nowLabel() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

// One WhatsApp simulator for both places:
// - mode="admin": the clinic's real AI agent, writes conversations & bookings to the CRM.
// - mode="demo": read-only sandbox for sales demos, saves nothing to real records.
export default function WhatsAppSimulator({
  mode = "admin",
  clinicSlug = "levantalo",
  writeToDb,
  onNeedsHuman,
  className = "",
}) {
  const isDemo = mode === "demo";
  const persist = mode === "admin" && writeToDb !== false;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [needsHuman, setNeedsHuman] = useState(false);
  const [phone, setPhone] = useState(ADMIN_PHONE);
  const [status, setStatus] = useState(null);
  const [started, setStarted] = useState(false);
  const endRef = useRef(null);

  const demoFn = useServerFn(simulateClinicDemo);
  const agentFn = useServerFn(simulateClinicAgent);
  const statusFn = useServerFn(clinicAgentStatus);

  useEffect(() => {
    if (!persist) return;
    statusFn({ data: { slug: clinicSlug, pin: clinicPin(clinicSlug) } })
      .then(setStatus)
      .catch(() => {});
  }, [persist, clinicSlug]);

  function pushBot(replies) {
    setMessages((list) => [
      ...list,
      ...replies.map((text, i) => ({
        id: `${Date.now()}-b${i}`,
        from: "bot",
        text,
        time: nowLabel(),
      })),
    ]);
  }

  async function greet() {
    setSending(true);
    try {
      const res = await demoFn({ data: { slug: clinicSlug, body: "هلا", history: [] } });
      pushBot(res?.replies?.length ? res.replies : ["—"]);
    } catch {
      setMessages((list) => [
        ...list,
        { id: `${Date.now()}-e`, from: "system", text: "تعذر تشغيل المحادثة التجريبية.", time: nowLabel() },
      ]);
    } finally {
      setSending(false);
    }
  }

  useEffect(() => {
    if (persist || started) return;
    setStarted(true);
    greet();
  }, [persist, started]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  async function submit(text) {
    const body = (text ?? input).trim();
    if (!body || sending) return;
    setInput("");
    const userMsg = { id: `${Date.now()}-u`, from: "patient", text: body, time: nowLabel() };
    setMessages((list) => [...list, userMsg]);
    setSending(true);
    try {
      let res;
      if (!persist) {
        const history = [...messages, userMsg]
          .filter((m) => m.from === "patient" || m.from === "bot")
          .slice(-8)
          .map((m) => ({ direction: m.from === "patient" ? "in" : "out", body: m.text }));
        res = await demoFn({ data: { slug: clinicSlug, body, history } });
      } else {
        res = await agentFn({
          data: { slug: clinicSlug, pin: clinicPin(clinicSlug), phone, body },
        });
      }
      pushBot(res?.replies?.length ? res.replies : ["—"]);
      if (persist && res?.intent === "needs_human") {
        setNeedsHuman(true);
        onNeedsHuman?.(true);
        setMessages((list) => [
          ...list,
          {
            id: `${Date.now()}-s`,
            from: "system",
            text: "تم تحويل المحادثة لموظف — توقف الرد الآلي لهذا الرقم",
            time: nowLabel(),
          },
        ]);
      }
    } catch {
      setMessages((list) => [
        ...list,
        { id: `${Date.now()}-e`, from: "system", text: "تعذر إرسال الرسالة، جرّب مرة ثانية.", time: nowLabel() },
      ]);
    } finally {
      setSending(false);
    }
  }

  function newConversation() {
    setMessages([]);
    setNeedsHuman(false);
    onNeedsHuman?.(false);
    if (!persist) greet();
  }

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-[22px] border border-black/10 bg-[#efeae2] shadow-[0_30px_70px_-50px_rgba(0,0,0,0.5)] ${className}`}
    >
      {!persist ? (
        <div className="flex items-center gap-2 border-b border-amber-300 bg-amber-100 px-4 py-2.5 text-[11.5px] font-bold text-amber-900">
          <Sparkles className="h-3.5 w-3.5" />
          وضع تجريبي — لا يُحفظ في سجل المرضى أو الحجوزات.
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 bg-white px-4 py-3">
            <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#111b21]">
              <Bot className="h-4 w-4 text-[#25D366]" />
              وكيل الرد الآلي على واتساب
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-bold">
              <span className="rounded-full bg-[#25D366]/10 px-2.5 py-1 text-[#0b6b3a]">
                الوكيل: {status?.model || "جاهز"}
              </span>
              <span
                className="rounded-full px-2.5 py-1"
                style={{
                  backgroundColor: status?.provider ? "#E7F6EC" : "#FBEFD9",
                  color: status?.provider ? "#1F6B3A" : "#8A6416",
                }}
              >
                {status?.provider
                  ? "قناة واتساب الرسمية مربوطة"
                  : "قناة الإرسال غير مربوطة — الردود تُسجَّل في قائمة الإرسال"}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-b border-black/10 bg-white px-4 py-2.5">
            <label className="text-[11px] font-bold text-[#667781]">رقم المريض للتجربة</label>
            <input
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-40 rounded-full border border-black/10 px-3 py-1.5 text-[12px] text-[#111b21] outline-none focus:border-[#25D366]"
            />
          </div>
        </>
      )}

      <div className="max-h-[58vh] min-h-[300px] flex-1 space-y-2 overflow-y-auto px-4 py-5">
        {messages.length === 0 && !sending && (
          <div className="py-14 text-center text-[12.5px] text-[#667781]">
            {!persist ? "جاري بدء المحادثة…" : "اكتب رسالة مثل: «هلا، أبغى أحجز موعد ليزر» أو «أبغى ألغي موعدي»."}
          </div>
        )}
        {messages.map((m) => (
          <ChatBubble key={m.id} from={m.from} text={m.text} time={m.time} />
        ))}
        {sending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1 rounded-2xl rounded-br-sm bg-white px-4 py-3 shadow-sm">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#667781]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#667781] [animation-delay:120ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#667781] [animation-delay:240ms]" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-black/10 bg-[#f0f2f5] px-3 py-3">
        <div className="mb-2.5 flex flex-wrap gap-2">
          {CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={sending}
              onClick={() => submit(chip)}
              className="rounded-full border border-[#075E54]/20 bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#075E54] transition hover:bg-[#075E54]/5 disabled:opacity-50"
            >
              {chip}
            </button>
          ))}
          <button
            type="button"
            disabled={sending}
            onClick={newConversation}
            className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#3b4a54] transition hover:bg-black/5 disabled:opacity-50"
          >
            <RotateCcw className="h-3 w-3" />
            محادثة جديدة
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={needsHuman ? "المحادثة محوّلة لموظف…" : "اكتب رسالة كمريض…"}
            className="flex-1 rounded-full border border-black/10 bg-white px-4 py-3 text-[13.5px] text-[#111b21] outline-none focus:border-[#25D366]"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition hover:bg-[#1eb658] disabled:opacity-50"
            aria-label="إرسال"
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </form>
      </div>
    </div>
  );
}