import api from "@/api/axios";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import AppAlert from "@/components/ui/app-alert";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { useEffect, useState } from "react";
import { departementsColumns } from "../columns/DepartementsColumn";
import BaseModal from "@/components/layouts/BaseModal";
import AddDepartementForm from "./AddDepartementForm";
import { Button } from "@/components/ui/button";

export default function Departements() {
  const [open, setOpen] = useState(false);
  const [departements, setDepartements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  const getDepartements = async () => {
    setLoading(true);
    try {
      const res = await api.get("/departements");
      setDepartements(res.data.data);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDepartements();
    if (!alert) return;

    const timer = setTimeout(() => {
      setAlert(null);
    }, 5000); // 10 detik

    return () => clearTimeout(timer);
  }, [alert]);

  const handleDeleteDepartement = async (id) => {
    try {
      await api.delete(`/departements/${id}`);
      getDepartements();
      setAlert(
        <AppAlert
          type="success"
          title="success"
          description="Departement deleted successfully"
        />,
      );
    } catch (error) {
      setAlert(
        <AppAlert
          type="error"
          title="error deleting departement"
          description={error.response.data.message}
        />,
      );
      console.log(error);
    }
  };

  const handleSuccess = async () => {
    getDepartements();
    setAlert(
      <AppAlert
        type="success"
        title="success"
        description="Departement added successfully"
      />,
    );
  };

  return (
    <DashboardLayout>
      <>
        <BaseModal open={open} onOpenChange={setOpen} title={"Add Departemen"}>
          <AddDepartementForm
            onSuccess={handleSuccess}
            onClose={() => setOpen(false)}
          />
        </BaseModal>
      </>
      <h1 className="text-2xl font-bold">Departements</h1>
      <p className="text-muted-foreground mb-4">List of all departements</p>

      <Card className="p-4 bg-slate-800/60 border-slate-700 backdrop-blur">
        <Button className="mb w-fit" onClick={() => setOpen(true)}>
          Add Departement
        </Button>
        <DataTable
          columns={departementsColumns(handleDeleteDepartement)}
          data={departements}
          loading={loading}
          searchableColumn="name"
          defaultSorting={[{ id: "name", desc: false }]}
        />
      </Card>
      {alert && <div className="fixed bottom-4 right-4 z-50">{alert}</div>}
    </DashboardLayout>
  );
}
