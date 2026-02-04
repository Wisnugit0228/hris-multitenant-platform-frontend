export const employeesColumns = [
  {
    accessorKey: "full_name",
    header: "Name",
  },
  {
    accessorKey: "employee_code",
    header: "Employee Code",
  },
  {
    accessorKey: "department",
    header: "Departement",
  },
  {
    accessorKey: "position",
    header: "Position",
  },
  {
    accessorKey: "join_date",
    header: "join Date",
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => {
      const isActive = row.original.is_active;

      return (
        <span
          className={`font-semibold ${
            isActive ? "text-green-600" : "text-red-600"
          }`}
        >
          {isActive ? "Aktif" : "Nonaktif"}
        </span>
      );
    },
  },
];
