import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import TooltipAction from "@/components/ui/tooltipAction";
import { Pencil, Trash2 } from "lucide-react";

export const departementsColumns = (onDeleteDep) => [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <span className="font-medium capitalize">{row.original.name}</span>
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
              title="Delete Departemen?"
              description="Departement can be deleted"
              confirmText="Delete"
              onConfirm={() => onDeleteDep(row.original.id)}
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
