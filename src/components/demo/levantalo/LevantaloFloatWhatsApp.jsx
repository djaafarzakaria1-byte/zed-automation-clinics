import { MessageCircle } from "lucide-react";
import { whatsappDigits } from "@/lib/demoClinics";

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
      className="zed-pulse fixed bottom-5 end-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white transition hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}