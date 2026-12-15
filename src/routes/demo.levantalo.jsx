import { createFileRoute } from "@tanstack/react-router";
import { LangProvider } from "@/lib/lang";
import DemoClinicPage from "@/components/demo/DemoClinicPage";

export const Route = createFileRoute("/demo/levantalo")({
  head: () => ({ meta: [{ title: "عيادات ليفنتالو — احجز موعدك" }] }),
  component: LevantaloDemo,
});

function LevantaloDemo() {
  return (
    <LangProvider>
      <DemoClinicPage slug="levantalo" />
    </LangProvider>
  );
}