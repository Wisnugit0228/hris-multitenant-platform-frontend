import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import TooltipAction from "@/components/ui/tooltipAction";
import { Pencil, Trash2 } from "lucide-react";

export const rolesGlobalColumns = (onDeleteRole) => [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "description",
    header: "Description",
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
              onConfirm={() => onDeleteRole(row.original.id)}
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
