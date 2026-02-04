import { Button } from "@/components/ui/button";
import TooltipAction from "@/components/ui/tooltipAction";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { Pencil, Trash2 } from "lucide-react";

export const usersColumns = (onDeleteUser) => [
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "roles",
    header: "Role",
    cell: ({ row }) => row.original.roles?.map((r) => r.name).join(", ") || "-",
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => (
      <span
        className={
          row.original.is_active
            ? "text-green-600 font-semibold"
            : "text-red-600 font-semibold"
        }
      >
        {row.original.is_active ? "Aktif" : "Tidak Aktif"}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Aksi",
    cell: ({ row }) => (
      <div className="flex gap-2">
        <>
          <TooltipAction text={"edit"}>
            <Button size="icon" variant="outline">
              <Pencil size={16} />
            </Button>
          </TooltipAction>

          <TooltipAction text={"delete"}>
            <ConfirmDialog
              title="Delete Role?"
              description="role can't be back"
              confirmText="Delete"
              onConfirm={() => onDeleteUser(row.original.id)}
            >
              <Button size="icon" variant="destructive">
                <Trash2 size={16} />
              </Button>
            </ConfirmDialog>
          </TooltipAction>
        </>
      </div>
    ),
  },
];
