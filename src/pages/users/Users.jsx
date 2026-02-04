import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { usersColumns } from "../columns/UsersColumn";
import api from "../../api/axios";
import { Button } from "@/components/ui/button";
import BaseModal from "@/components/layouts/BaseModal";
import AddUserForm from "./AddUserForm";
import AppAlert from "@/components/ui/app-alert";

export default function Users() {
  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  const getUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await api.delete(`/users/${userId}`);
      getUsers();
      setAlert(
        <AppAlert
          type="success"
          title="success"
          description="User deleted successfully"
        />,
      );
    } catch (error) {
      setAlert(
        <AppAlert
          type="error"
          title="error deleting user"
          description={error.response.data.message}
        />,
      );
      console.log(error);
    }
  };

  const handleAddUserSuccess = async () => {
    await getUsers();
    setAlert(
      <AppAlert
        type="success"
        title="Success"
        description="User added successfully"
      />,
    );
  };

  useEffect(() => {
    getUsers();
    if (!alert) return;

    const timer = setTimeout(() => {
      setAlert(null);
    }, 5000); // 10 detik

    return () => clearTimeout(timer);
  }, [alert]);

  return (
    <DashboardLayout>
      <>
        <BaseModal open={open} onOpenChange={setOpen} title="Add User">
          <AddUserForm
            onSuccess={getUsers}
            onClose={() => setOpen(false)}
            onAlert={handleAddUserSuccess}
          />
        </BaseModal>
      </>

      <h1 className="text-2xl font-bold">Users</h1>
      <p className="text-muted-foreground mb-4">List of Users</p>

      <Card className="p-4 bg-slate-800/60 border-slate-700 backdrop-blur">
        <Button className="mb w-fit" onClick={() => setOpen(true)}>
          Add User
        </Button>
        <DataTable
          columns={usersColumns(handleDeleteUser)}
          data={users}
          loading={loading}
          searchableColumn="email"
          defaultSorting={[{ id: "email", desc: false }]}
        />
      </Card>
      {alert && <div className="fixed bottom-4 right-4 z-50">{alert}</div>}
    </DashboardLayout>
  );
}
