import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import LeadsTable from "@/components/crm/LeadsTable";
import AddClinicDialog from "@/components/crm/AddClinicDialog";
import ClinicEditDialog from "@/components/crm/ClinicEditDialog";
import { deleteClinicLead, listClinicLeads, updateClinicLead } from "@/lib/booking-fns";
import { clinicPassword } from "@/lib/clinicAuth";

export default function ClinicsManager() {
  const [clinics, setClinics] = useState([]);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState("");

  const listLeads = useServerFn(listClinicLeads);
  const updateLead = useServerFn(updateClinicLead);
  const removeLead = useServerFn(deleteClinicLead);

  useEffect(() => {
    listLeads({ data: { password: clinicPassword() } })
      .then((rows) => setClinics(rows || []))
      .catch(() => setError("تعذر تحميل العيادات."));
  }, []);

  async function changeStatus(id, status) {
    setClinics((list) => list.map((c) => (c.id === id ? { ...c, status } : c)));
    try {
      await updateLead({ data: { password: clinicPassword(), id, patch: { status } } });
    } catch {
      setError("تعذر تحديث الحالة.");
    }
  }

  function openEdit(clinic) {
    setEditing(clinic);
    setDialogOpen(true);
  }

  async function saveEdit(patch) {
    const updated = await updateLead({
      data: { password: clinicPassword(), id: editing.id, patch },
    });
    setClinics((list) =>
      list.map((c) => (c.id === editing.id ? { ...c, ...patch, ...(updated || {}) } : c)),
    );
    setDialogOpen(false);
  }

  async function removeClinic(id) {
    await removeLead({ data: { password: clinicPassword(), id } });
    setClinics((list) => list.filter((c) => c.id !== id));
    setDialogOpen(false);
  }

  const q = query.trim().toLowerCase();
  const filtered = q ? clinics.filter((c) => (c.name || "").toLowerCase().includes(q)) : clinics;

  return (
    <div className="card-lux p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-[15px] font-extrabold">عيادات الـCRM</h2>
        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="بحث…"
            className="field w-40 bg-background py-2 text-[12px]"
          />
          <AddClinicDialog onCreated={(c) => setClinics((list) => [c, ...list])} />
        </div>
      </div>
      {error && <p className="mt-3 text-[12px] text-destructive">{error}</p>}
      <div className="mt-5">
        <LeadsTable
          clinics={filtered}
          onStatusChange={changeStatus}
          onEdit={openEdit}
          onDelete={(c) => removeClinic(c.id)}
        />
      </div>
      <ClinicEditDialog
        clinic={editing}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={saveEdit}
        onDelete={removeClinic}
      />
    </div>
  );
}