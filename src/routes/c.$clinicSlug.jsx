import { createFileRoute, notFound } from "@tanstack/react-router";
import { getClinicSite } from "@/lib/clinic-fns";
import { ClinicProvider } from "@/lib/levantaloContent";
import LevantaloPage from "@/components/demo/levantalo/LevantaloPage";

// Dynamic clinic website: /c/{clinicSlug} — one route for every clinic tenant.
export const Route = createFileRoute("/c/$clinicSlug")({
  loader: async ({ params }) => {
    const site = await getClinicSite({ data: { slug: params.clinicSlug } });
    if (!site) throw notFound();
    return site;
  },
  head: ({ loaderData }) => {
    const clinic = loaderData?.clinic;
    const brand = loaderData?.content?.brand || {};
    const name = brand.nameAr || clinic?.name || "عيادة";
    const subtitle = loaderData?.content?.hero?.subtitle || "";
    return {
      meta: [
        { title: name },
        {
          name: "description",
          content: `${name}${subtitle ? ` — ${subtitle}` : ""}. احجز موعدك عبر واتساب.`,
        },
      ],
    };
  },
  component: ClinicSitePage,
});

function ClinicSitePage() {
  const site = Route.useLoaderData();
  return (
    <ClinicProvider site={site}>
      <LevantaloPage />
    </ClinicProvider>
  );
}