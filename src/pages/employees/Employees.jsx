import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { employeesColumns } from "../columns/EmployeesColumn";
import { useEffect, useState } from "react";
import api from "@/api/axios";
import { set } from "date-fns";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const getEmployees = async () => {
    setLoading(true);
    try {
      const res = await api.get("/employees");

      // 🔥 flatten employees dari users
      const users = res.data.data;

      const employees = users.flatMap((user) =>
        user.employees.map((emp) => ({
          ...emp,
          user_email: user.email,
          is_active: user.is_active ? "Active" : "Inactive",
        })),
      );
      setEmployees(employees);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold">Employees</h1>
      <p className="text-muted-foreground mb-4">List of employees</p>

      <Card className="p-4 bg-slate-800/60 border-slate-700 backdrop-blur">
        <DataTable columns={employeesColumns} data={employees} />
      </Card>
    </DashboardLayout>
  );
}
