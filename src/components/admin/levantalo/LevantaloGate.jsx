import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import { GOLD } from "@/lib/levantaloData";
import { setClinicPin } from "@/lib/clinicAuth";
import { verifyClinicAdmin } from "@/lib/clinic-fns";

export default function LevantaloGate({ slug, onUnlocked }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const verify = useServerFn(verifyClinicAdmin);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await verify({ data: { slug, pin: password.trim() } });
      if (res?.ok) {
        setClinicPin(slug, password.trim());
        onUnlocked(res.clinic);
      } else {
        setError("كلمة المرور غير صحيحة.");
      }
    } catch (err) {
      setError(err?.status === 401 ? "كلمة المرور غير صحيحة." : "تعذر التحقق، جرّب مرة ثانية.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center px-5 py-16"
      style={{ background: `linear-gradient(160deg, ${GOLD.mochaDeep} 0%, ${GOLD.mocha} 55%, ${GOLD.mochaMid} 100%)` }}
    >
      <div className="w-full max-w-md">
        <div
          className="rounded-[26px] border p-8 text-white"
          style={{ borderColor: `${GOLD.goldLight}55`, backgroundColor: "rgba(255,255,255,0.07)" }}
        >
          <span
            className="grid h-12 w-12 place-items-center rounded-2xl"
            style={{ backgroundColor: `${GOLD.goldLight}22`, color: GOLD.goldLight }}
          >
            <Lock className="h-5 w-5" />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-extrabold" style={{ color: GOLD.goldLight }}>
            لوحة إدارة العيادة
          </h1>
          <p className="mt-2 text-[13px] leading-7 text-white/60">
            لوحة خاصة بالعيادة: الحجوزات ووكيل واتساب والرسائل ومحتوى صفحة العيادة. أدخل كلمة المرور للمتابعة.
          </p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <div>
              <label className="mb-2 block text-[12px] font-semibold text-white/80">كلمة المرور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                placeholder="••••••••"
                dir="ltr"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white/40 focus:outline-none focus:ring-4 focus:ring-white/10"
              />
            </div>

            {error && <p className="rounded-xl bg-red-500/15 px-4 py-2.5 text-[12px] text-red-100">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-extrabold transition hover:opacity-90 disabled:opacity-70"
              style={{ backgroundColor: GOLD.gold, color: "#FFFFFF" }}
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              دخول
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}