import { Button } from "@/components/ui/button";
import TooltipAction from "@/components/ui/tooltipAction";
import { Pencil, Trash2 } from "lucide-react";

export const tenantsColumns = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <span
        className={
          row.original.status
            ? "text-green-600 font-semibold"
            : "text-red-600 font-semibold"
        }
      >
        {row.original.status ? "Aktif" : "Tidak Aktif"}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Aksi",
    cell: ({ row }) => {
      return (
        <>
          <div className="flex gap-2">
            <TooltipAction text={"edit"}>
              <Button size="icon" variant="outline">
                <Pencil size={16} />
              </Button>
            </TooltipAction>

            <TooltipAction text={"delete"}>
              <Button size="icon" variant="destructive">
                <Trash2 size={16} />
              </Button>
            </TooltipAction>
          </div>
        </>
      );
    },
  },
];
