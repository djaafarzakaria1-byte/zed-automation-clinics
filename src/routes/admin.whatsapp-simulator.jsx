import { createFileRoute } from "@tanstack/react-router";
import SimulatorPage from "@/components/whatsapp/SimulatorPage";

// Public demo simulator (read-only sandbox). Pick a clinic with ?clinic={slug}.
export const Route = createFileRoute("/admin/whatsapp-simulator")({
  ssr: false,
  validateSearch: (search) => ({ clinic: search.clinic || "levantalo" }),
  head: () => ({
    meta: [
      { title: "محاكي واتساب — Zednova" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SimulatorRoute,
});

function SimulatorRoute() {
  const { clinic } = Route.useSearch();
  return <SimulatorPage clinicSlug={clinic || "levantalo"} />;
}