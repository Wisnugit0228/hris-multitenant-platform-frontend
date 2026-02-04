import { Button } from "@/components/ui/button";
import { Pencil, Trash2, ClipboardPlus } from "lucide-react";

import TooltipAction from "@/components/ui/tooltipAction";
import ConfirmDialog from "@/components/ui/confirm-dialog";

export const rolesColumns = (
  onDeletePermission,
  onAddPermission,
  onDeleteRole,
) => [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <span className="font-medium capitalize">{row.original.name}</span>
    ),
  },
  {
    accessorKey: "permissions",
    header: "Permissions",
    cell: ({ row }) => {
      const permissions = row.original.permissions;

      if (!permissions?.length) return "-";
      const isAdmin = row.original.name === "admin";
      return (
        <div className="flex flex-col gap-1 max-w-xs">
          {permissions.map((p) => (
            <div
              key={p.id}
              className="
              flex items-center justify-between
              px-3 py-1
              rounded-md
              bg-slate-700
              text-slate-200
              text-xs
            "
            >
              <span>
                {p.module}:{p.action}
              </span>
              {!isAdmin && (
                <TooltipAction text="delete permission">
                  <button
                    onClick={() => onDeletePermission(p.RolePermission.id)}
                    className="ml-2 text-red-400 hover:text-red-600 font-bold"
                  >
                    ✕
                  </button>
                </TooltipAction>
              )}
            </div>
          ))}
        </div>
      );
    },
  },

  {
    id: "actions",
    header: "Aksi",
    cell: ({ row }) => {
      const roleId = row.original.id;
      return (
        <>
          <div className="flex gap-2">
            <TooltipAction text={"add permission"}>
              <Button size="icon" onClick={() => onAddPermission(row.original)}>
                <ClipboardPlus size={16} />
              </Button>
            </TooltipAction>
            <TooltipAction text={"edit"}>
              <Button size="icon" variant="outline">
                <Pencil size={16} />
              </Button>
            </TooltipAction>
            <ConfirmDialog
              title="Delete Role?"
              description="role can't be back"
              confirmText="Delete"
              onConfirm={() => onDeleteRole(roleId)}
            >
              <TooltipAction text="delete">
                <Button size="icon" variant="destructive">
                  <Trash2 size={16} />
                </Button>
              </TooltipAction>
            </ConfirmDialog>{" "}
          </div>
        </>
      );
    },
  },
];
