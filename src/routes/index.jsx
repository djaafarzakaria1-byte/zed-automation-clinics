import { createFileRoute } from "@tanstack/react-router";
import SiteNav from "@/components/landing/SiteNav";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import OfferSection from "@/components/landing/OfferSection";
import Testimonials from "@/components/landing/Testimonials";
import BookingForm from "@/components/landing/BookingForm";
import SiteFooter from "@/components/landing/SiteFooter";
import { useSiteContent } from "@/lib/siteContent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zed Automation — نظام حجز واتساب لعيادات الرياض" },
      {
        name: "description",
        content:
          "نظام حجز واتساب تلقائي بالعربي السعودي لعيادات الأسنان والتجميل في الرياض. رد 24/7، حجز تلقائي، تذكيرات، CRM، وتسليم في 7 أيام.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const content = useSiteContent();
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero content={content.hero} />
        <Features items={content.features} />
        <OfferSection prices={content.prices} />
        <Testimonials items={content.testimonials} />
        <BookingForm />
      </main>
      <SiteFooter />
    </div>
  );
}