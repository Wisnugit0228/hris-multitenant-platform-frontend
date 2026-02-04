import api from "../api/axios";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const getUser = async () => {
    try {
      const res = await api.get("/users/myuser");
      setUser(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <h3 className="text-muted-foreground">
        MY TENANT: {user?.tenant.name.toUpperCase()}
      </h3>
    </DashboardLayout>
  );
}
