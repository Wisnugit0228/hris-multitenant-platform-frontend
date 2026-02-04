import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import api from "@/api/axios";
import { Button } from "@/components/ui/button";
import BaseModal from "@/components/layouts/BaseModal";
import { rolesColumns } from "../columns/RolesColumn";
import AddRoleForm from "./AddRoleForm";
import { set } from "date-fns";
import AddRolePermissionForm from "./AddRolePermissionForm";
import { ro } from "date-fns/locale";

export default function Roles() {
  const [open, setOpen] = useState(false);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openAddPermission, setOpenAddPermission] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState(null);
  const [selectedPermissions, setSelectedPermissions] = useState([]);

  const getRoles = async () => {
    try {
      const res = await api.get("/roles");
      setRoles(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteRolePermission = async (rolePermissionId) => {
    try {
      await api.delete(`/role-permissions/${rolePermissionId}`);
      getRoles();
    } catch (error) {
      console.log(error);
    }
  };

  const handlerAddPermission = (role) => {
    setSelectedRoleId(role.id);
    setSelectedPermissions(role.permissions || []);
    setOpenAddPermission(true);
  };

  const handlerDeleteRole = async (roleId) => {
    try {
      await api.delete(`/roles/${roleId}`);
      getRoles();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRoles();
  }, []);

  return (
    <DashboardLayout>
      <>
        <BaseModal open={open} onOpenChange={setOpen} title="Add Role">
          <AddRoleForm onSuccess={getRoles} onClose={() => setOpen(false)} />
        </BaseModal>
        <BaseModal
          open={openAddPermission}
          onOpenChange={setOpenAddPermission}
          title="Add Permission to Role"
        >
          <AddRolePermissionForm
            roleId={selectedRoleId}
            rolePermissions={selectedPermissions}
            onSuccess={getRoles}
            onClose={() => setOpenAddPermission(false)}
          />
        </BaseModal>
      </>
      <h1 className="text-2xl font-bold">Roles</h1>
      <p className="text-muted-foreground mb-4">Lost of Roles</p>

      <Card className="p-4 bg-slate-800/60 border-slate-700 backdrop-blur">
        <Button className="mb w-fit" onClick={() => setOpen(true)}>
          Add Role
        </Button>
        <DataTable
          columns={rolesColumns(
            deleteRolePermission,
            handlerAddPermission,
            handlerDeleteRole,
          )}
          data={roles}
          loading={loading}
          searchableColumn="name"
          defaultSorting={[{ id: "name", desc: false }]}
        />
      </Card>
    </DashboardLayout>
  );
}
