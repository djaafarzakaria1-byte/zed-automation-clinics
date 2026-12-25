import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy alias: the Levantalo demo now lives at the dynamic clinic route.
export const Route = createFileRoute("/demo/levantalo")({
  beforeLoad: () => {
    throw redirect({ to: "/c/$clinicSlug", params: { clinicSlug: "levantalo" } });
  },
  component: () => null,
});