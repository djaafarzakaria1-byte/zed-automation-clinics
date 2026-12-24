import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CalendarDays, Check, Loader2, Phone, X } from "lucide-react";
import { listClinicAppointments, updateClinicAppointmentStatus } from "@/lib/levantalo-fns";
import { levantaloPassword } from "@/lib/levantaloAuth";
import { GOLD } from "@/lib/levantaloData";

const STATUS_LABEL = {
  pending: "بانتظار التأكيد",
  confirmed: "مؤكد",
  completed: "تم",
  cancelled: "ملغي",
  no_show: "لم يحضر",
};

const ACTIONS = {
  pending: [
    { status: "confirmed", label: "تأكيد", icon: Check },
    { status: "cancelled", label: "إلغاء", icon: X },
  ],
  confirmed: [
    { status: "completed", label: "تم", icon: Check },
    { status: "cancelled", label: "إلغاء", icon: X },
  ],
};

export default function BookingsPanel() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");
  const load = useServerFn(listClinicAppointments);
  const changeStatus = useServerFn(updateClinicAppointmentStatus);

  useEffect(() => {
    let alive = true;
    load({ data: { password: levantaloPassword() } })
      .then((items) => {
        if (alive) setRows(items);
      })
      .catch(() => {
        if (alive) setError("تعذر تحميل الحجوزات.");
      });
    return () => {
      alive = false;
    };
  }, []);

  async function onStatus(id, status) {
    setBusyId(id);
    setError("");
    try {
      await changeStatus({ data: { password: levantaloPassword(), id, status } });
      setRows((list) => list.map((r) => (r.id === id ? { ...r, status } : r)));
    } catch {
      setError("تعذر تحديث حالة الحجز، جرّب مرة ثانية.");
    } finally {
      setBusyId("");
    }
  }

  return (
    <section
      id="bookings"
      className="rounded-[24px] border bg-white p-6 shadow-[0_30px_70px_-60px_#2A180F]"
      style={{ borderColor: GOLD.line }}
    >
      <div className="flex items-center gap-2">
        <CalendarDays className="h-4 w-4" style={{ color: GOLD.gold }} />
        <h2 className="font-heading text-[16px] font-extrabold" style={{ color: GOLD.ink }}>
          حجوزات العيادة
        </h2>
      </div>

      {error && <p className="mt-4 text-[12.5px] text-red-600">{error}</p>}

      {!rows && !error ? (
        <div className="mt-6 flex items-center justify-center gap-2 py-10 text-[12.5px]" style={{ color: GOLD.muted }}>
          <Loader2 className="h-4 w-4 animate-spin" />
          جاري تحميل الحجوزات…
        </div>
      ) : rows && rows.length === 0 ? (
        <p className="mt-6 rounded-xl px-4 py-8 text-center text-[12.5px]" style={{ backgroundColor: GOLD.cream, color: GOLD.muted }}>
          لا توجد حجوزات بعد.
        </p>
      ) : rows ? (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-start text-[12.5px]">
            <thead>
              <tr style={{ color: GOLD.muted }}>
                <th className="px-3 py-2 text-start font-bold">العميل</th>
                <th className="px-3 py-2 text-start font-bold">الجوال</th>
                <th className="px-3 py-2 text-start font-bold">الخدمة</th>
                <th className="px-3 py-2 text-start font-bold">الموعد</th>
                <th className="px-3 py-2 text-start font-bold">الحالة</th>
                <th className="px-3 py-2 text-start font-bold">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const status = row.status || "pending";
                const actions = ACTIONS[status] || [];
                return (
                  <tr key={row.id} className="border-t" style={{ borderColor: GOLD.line }}>
                    <td className="px-3 py-3 align-top" style={{ color: GOLD.ink }}>
                      {row.patient_name || "—"}
                    </td>
                    <td className="px-3 py-3 align-top" dir="ltr" style={{ color: GOLD.ink }}>
                      {row.phone ? (
                        <a
                          href={`https://wa.me/${String(row.phone).replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold"
                          style={{ color: GOLD.goldDeep }}
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {row.phone}
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-3 py-3 align-top" style={{ color: GOLD.ink }}>
                      {row.service || "—"}
                    </td>
                    <td className="px-3 py-3 align-top" dir="ltr" style={{ color: GOLD.ink }}>
                      {[row.date, row.time].filter(Boolean).join(" ") || "—"}
                    </td>
                    <td className="px-3 py-3 align-top">
                      <span
                        className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                        style={{ backgroundColor: `${GOLD.gold}1f`, color: GOLD.goldDeep }}
                      >
                        {STATUS_LABEL[status] || status}
                      </span>
                    </td>
                    <td className="px-3 py-3 align-top">
                      {actions.length ? (
                        <div className="flex flex-wrap gap-1.5">
                          {actions.map(({ status: next, label, icon: Icon }) => (
                            <button
                              key={next}
                              type="button"
                              disabled={busyId === row.id}
                              onClick={() => onStatus(row.id, next)}
                              className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition hover:bg-white disabled:opacity-60"
                              style={{ borderColor: GOLD.line, color: GOLD.goldDeep }}
                            >
                              {busyId === row.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Icon className="h-3 w-3" />}
                              {label}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span style={{ color: GOLD.muted }}>—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}