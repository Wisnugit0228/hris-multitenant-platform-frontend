import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import api from "@/api/axios";
import { Button } from "@/components/ui/button";
import { set } from "date-fns";
import { tenantsColumns } from "../columns/TenantsColumn";
import AppAlert from "@/components/ui/app-alert";
import BaseModal from "@/components/layouts/BaseModal";
import AddTenantForm from "./addTenantForm";

export default function Tenants() {
  const [open, setOpen] = useState(false);
  const [alert, setAlert] = useState(null);
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);

  const getTenants = async () => {
    setLoading(true);
    try {
      const res = await api.get("/tenants");
      setTenants(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onSuccess = async () => {
    await getTenants();
    setAlert(
      <AppAlert
        type="success"
        title="success"
        description="Tenant added successfully"
      />,
    );
  };

  useEffect(() => {
    getTenants();
  }, []);

  return (
    <DashboardLayout>
      <>
        <BaseModal open={open} onOpenChange={setOpen} title="Add Tenant">
          <AddTenantForm onSuccess={onSuccess} onClose={() => setOpen(false)} />
        </BaseModal>
      </>
      <h1 className="text-2xl font-bold">Tenants</h1>
      <p className="text-muted-foreground mb-4">List of tenants</p>
      <Card className="p-4 bg-slate-800/60 border-slate-700 backdrop-blur">
        <Button className="mb w-fit" onClick={() => setOpen(true)}>
          Add Tenant
        </Button>
        <DataTable
          columns={tenantsColumns}
          data={tenants}
          loading={loading}
          searchableColumn="name"
          defaultSorting={[{ id: "name", desc: false }]}
        />
      </Card>
    </DashboardLayout>
  );
}
