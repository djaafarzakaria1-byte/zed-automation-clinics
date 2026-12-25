import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, MessageSquare, RefreshCw, Trash2 } from "lucide-react";
import {
  clearClinicMessages,
  deleteClinicConversation,
  deleteClinicMessage,
  listClinicMessages,
} from "@/lib/levantalo-fns";
import { levantaloPassword } from "@/lib/levantaloAuth";
import { GOLD } from "@/lib/levantaloData";

const STATUS_TEXT = {
  received: "مستلمة",
  replied: "تم الرد",
  queued: "في قائمة الإرسال",
  sent: "مرسلة",
  failed: "فشل الإرسال",
  needs_human: "تحتاج موظف",
};

export default function ClinicMessages() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const load = useServerFn(listClinicMessages);
  const removeOne = useServerFn(deleteClinicMessage);
  const removeConv = useServerFn(deleteClinicConversation);
  const clearAll = useServerFn(clearClinicMessages);

  function fetchRows() {
    setBusy("load");
    setError("");
    load({ data: { password: levantaloPassword() } })
      .then(setRows)
      .catch(() => setError("تعذر تحميل الرسائل."))
      .finally(() => setBusy(""));
  }

  useEffect(() => {
    fetchRows();
  }, []);

  const conversations = useMemo(() => {
    const map = new Map();
    for (const row of rows || []) {
      const key = row.phone || "—";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(row);
    }
    return [...map.entries()].map(([phone, list]) => ({ phone, list: [...list].reverse() }));
  }, [rows]);

  async function onDeleteMessage(row) {
    setBusy(row.id);
    setError("");
    try {
      await removeOne({ data: { password: levantaloPassword(), id: row.id } });
      setRows((list) => (list || []).filter((r) => r.id !== row.id));
    } catch {
      setError("تعذر حذف الرسالة، جرّب مرة ثانية.");
    } finally {
      setBusy("");
    }
  }

  async function onDeleteConversation(phone) {
    if (!window.confirm(`حذف كل رسائل المحادثة مع ${phone}؟`)) return;
    setBusy(`conv:${phone}`);
    setError("");
    try {
      await removeConv({ data: { password: levantaloPassword(), phone } });
      setRows((list) => (list || []).filter((r) => r.phone !== phone));
    } catch {
      setError("تعذر حذف المحادثة، جرّب مرة ثانية.");
    } finally {
      setBusy("");
    }
  }

  async function onClearAll() {
    if (!window.confirm("حذف كل سجل محادثات واتساب؟")) return;
    setBusy("all");
    setError("");
    try {
      await clearAll({ data: { password: levantaloPassword() } });
      setRows([]);
    } catch {
      setError("تعذر حذف السجل، جرّب مرة ثانية.");
    } finally {
      setBusy("");
    }
  }

  return (
    <section
      id="messages"
      className="rounded-[24px] border bg-white p-6 shadow-[0_30px_70px_-60px_#2A180F]"
      style={{ borderColor: GOLD.line }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4" style={{ color: GOLD.gold }} />
          <h2 className="font-heading text-[16px] font-extrabold" style={{ color: GOLD.ink }}>
            سجل محادثات واتساب
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {rows && rows.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              disabled={!!busy}
              className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11.5px] font-bold text-red-700 transition hover:bg-red-50 disabled:opacity-60"
              style={{ borderColor: "#E7C9C9" }}
            >
              {busy === "all" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
              حذف كل السجل
            </button>
          )}
          <button
            type="button"
            onClick={fetchRows}
            disabled={!!busy}
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11.5px] font-bold transition hover:bg-white disabled:opacity-60"
            style={{ borderColor: GOLD.line, color: GOLD.goldDeep }}
          >
            {busy === "load" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
            تحديث
          </button>
        </div>
      </div>

      {error && <p className="mt-4 text-[12.5px] text-red-600">{error}</p>}

      {!rows && !error ? (
        <div className="mt-6 flex items-center justify-center gap-2 py-10 text-[12.5px]" style={{ color: GOLD.muted }}>
          <Loader2 className="h-4 w-4 animate-spin" />
          جاري تحميل الرسائل…
        </div>
      ) : rows && rows.length === 0 ? (
        <p className="mt-6 rounded-xl px-4 py-8 text-center text-[12.5px]" style={{ backgroundColor: GOLD.cream, color: GOLD.muted }}>
          لا توجد رسائل بعد. جرّب المحادثة في وكيل واتساب وسيظهر السجل هنا.
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          {conversations.map(({ phone, list }) => (
            <div key={phone} className="rounded-2xl border p-4" style={{ borderColor: GOLD.line, backgroundColor: GOLD.cream }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[12px] font-bold" style={{ color: GOLD.ink }}>
                  <span dir="ltr">{phone}</span>
                  <span className="rounded-full px-2 py-0.5 text-[10.5px]" style={{ backgroundColor: `${GOLD.gold}1f`, color: GOLD.goldDeep }}>
                    {list.length} رسالة
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteConversation(phone)}
                  disabled={!!busy}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700 hover:underline disabled:opacity-60"
                >
                  {busy === `conv:${phone}` ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3 w-3" />}
                  حذف المحادثة
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                {list.map((row) => (
                  <div
                    key={row.id}
                    className="rounded-xl border bg-white p-3.5"
                    style={{ borderColor: GOLD.line, backgroundColor: row.direction === "in" ? "#FFFFFF" : "#FBF7EF" }}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold" style={{ color: GOLD.muted }}>
                      <span style={{ color: GOLD.goldDeep }}>{row.direction === "in" ? "المريض" : "العيادة"}</span>
                      {row.intent && (
                        <span className="rounded-full px-2 py-0.5" style={{ backgroundColor: `${GOLD.gold}1f`, color: GOLD.goldDeep }}>
                          {row.intent}
                        </span>
                      )}
                      <span className="rounded-full px-2 py-0.5" style={{ backgroundColor: `${GOLD.gold}12`, color: GOLD.goldDeep }}>
                        {STATUS_TEXT[row.status] || row.status || "—"}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteMessage(row)}
                        disabled={!!busy}
                        className="ms-auto grid h-7 w-7 place-items-center rounded-full text-red-700 transition hover:bg-red-50 disabled:opacity-60"
                        aria-label="حذف الرسالة"
                      >
                        {busy === row.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-[12.5px] leading-7" style={{ color: GOLD.ink }}>
                      {row.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}