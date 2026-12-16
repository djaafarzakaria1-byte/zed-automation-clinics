import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CalendarDays, Loader2, Phone } from "lucide-react";
import { listLevantaloBookings } from "@/lib/server-fns";
import { levantaloPassword } from "@/lib/levantaloAuth";
import { GOLD } from "@/lib/levantaloData";

export default function BookingsPanel() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const load = useServerFn(listLevantaloBookings);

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

  return (
    <section
      id="bookings"
      className="rounded-[24px] border bg-white p-6 shadow-[0_30px_70px_-60px_#2A180F]"
      style={{ borderColor: GOLD.line }}
    >
      <div className="flex items-center gap-2">
        <CalendarDays className="h-4 w-4" style={{ color: GOLD.gold }} />
        <h2 className="font-heading text-[16px] font-extrabold" style={{ color: GOLD.ink }}>
          حجوزات ليفنتالو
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
          <table className="w-full min-w-[640px] text-start text-[12.5px]">
            <thead>
              <tr style={{ color: GOLD.muted }}>
                <th className="px-3 py-2 text-start font-bold">العميل</th>
                <th className="px-3 py-2 text-start font-bold">الجوال</th>
                <th className="px-3 py-2 text-start font-bold">الخدمة</th>
                <th className="px-3 py-2 text-start font-bold">الموعد</th>
                <th className="px-3 py-2 text-start font-bold">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t" style={{ borderColor: GOLD.line }}>
                  <td className="px-3 py-3 align-top" style={{ color: GOLD.ink }}>
                    {row.notes || "—"}
                  </td>
                  <td className="px-3 py-3 align-top" dir="ltr" style={{ color: GOLD.ink }}>
                    {row.whatsapp ? (
                      <a
                        href={`https://wa.me/${String(row.whatsapp).replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold"
                        style={{ color: GOLD.goldDeep }}
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {row.whatsapp}
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-3 py-3 align-top" style={{ color: GOLD.ink }}>
                    {row.service || "—"}
                  </td>
                  <td className="px-3 py-3 align-top" dir="ltr" style={{ color: GOLD.ink }}>
                    {row.booking_date || "—"}
                  </td>
                  <td className="px-3 py-3 align-top">
                    <span
                      className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                      style={{ backgroundColor: `${GOLD.gold}1f`, color: GOLD.goldDeep }}
                    >
                      {row.status || "New"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}