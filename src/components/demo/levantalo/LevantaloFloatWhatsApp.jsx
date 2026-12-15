import { MessageCircle } from "lucide-react";
import { whatsappDigits } from "@/lib/demoClinics";
import { GOLD } from "@/lib/levantaloData";

export default function LevantaloFloatWhatsApp({ phone }) {
  const link = `https://wa.me/${whatsappDigits(phone)}?text=${encodeURIComponent(
    "مرحباً عيادات ليفنتالو، أرغب بحجز موعد.",
  )}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="احجز عبر واتساب"
      className="zed-pulse fixed bottom-6 end-6 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white transition hover:scale-105"
      style={{ outline: `2px solid ${GOLD.goldLight}`, outlineOffset: 3 }}
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}