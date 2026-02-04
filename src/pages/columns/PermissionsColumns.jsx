import { Button } from "@/components/ui/button";
import { Pencil, Trash2, ClipboardPlus } from "lucide-react";

import TooltipAction from "@/components/ui/tooltipAction";
export const permissionsColumns = [
  {
    id: "module",
    accessorKey: "module",
    header: "Module",
  },
  {
    accessorKey: "action",
    header: "Action",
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
