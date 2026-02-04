import api from "@/api/axios";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { DataTable } from "@/components/ui/data-table";
import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { permissionsColumns } from "../columns/PermissionsColumns";
import BaseModal from "@/components/layouts/BaseModal";
import AddPermissionForm from "./AddPermissionForm";
import { Button } from "@/components/ui/button";

export default function Permissions() {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const getPermissions = async () => {
    setLoading(true);
    try {
      const res = await api.get("/permissions");
      setPermissions(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPermissions();
  }, []);

  return (
    <DashboardLayout>
      <>
        <BaseModal open={open} onOpenChange={setOpen} title="Add Permission">
          <AddPermissionForm
            onSuccess={getPermissions}
            onClose={() => setOpen(false)}
          />
        </BaseModal>
      </>
      <h1 className="text-2xl font-bold">Permissions</h1>
      <p className="text-muted-foreground mb-4">List of Permissions</p>
      <Card className="p-4 bg-slate-800/60 border-slate-700 backdrop-blur">
        <Button className="mb w-fit" onClick={() => setOpen(true)}>
          Add Permissions
        </Button>
        <DataTable
          columns={permissionsColumns}
          data={permissions}
          loading={loading}
          searchableColumn="module"
          defaultSorting={[{ id: "module", desc: false }]}
        />
      </Card>
    </DashboardLayout>
  );
}
