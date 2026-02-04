import api from "@/api/axios";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { rolesGlobalColumns } from "../columns/RolesGlobalColumn";
import BaseModal from "@/components/layouts/BaseModal";
import AddRoleGlobalForm from "./AddRoleGlobalForm";

export default function RolesGlobal() {
  const [open, setOpen] = useState(false);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  const getRoles = async () => {
    try {
      const res = await api.get("/roles-global");
      setRoles(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteRole = async (roleId) => {
    try {
      await api.delete(`/roles-global/${roleId}`);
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
        <BaseModal open={open} onOpenChange={setOpen} title="Add Role Global">
          <AddRoleGlobalForm
            onSuccess={getRoles}
            onClose={() => setOpen(false)}
          />
        </BaseModal>
      </>
      <h1 className="text-2xl font-bold">Roles Global</h1>
      <p className="text-muted-foreground mb-4">Lost of Roles Global</p>

      <Card className="p-4 bg-slate-800/60 border-slate-700 backdrop-blur">
        <Button className="mb w-fit" onClick={() => setOpen(true)}>
          Add Role
        </Button>
        <DataTable
          columns={rolesGlobalColumns(deleteRole)}
          data={roles}
          loading={loading}
          searchableColumn="name"
          defaultSorting={[{ id: "name", desc: false }]}
        />
      </Card>
    </DashboardLayout>
  );
}
