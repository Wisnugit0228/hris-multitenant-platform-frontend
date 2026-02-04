import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2Icon, AlertCircleIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AppAlert({
  type = "success",
  title,
  description,
  className,
}) {
  const isSuccess = type === "success";

  return (
    <Alert
      variant={isSuccess ? "default" : "destructive"}
      className={cn(
        "max-w-md flex items-start gap-2",
        isSuccess && "border-green-500/50 bg-green-500/10 text-green-400",
        className,
      )}
    >
      {isSuccess ? (
        <CheckCircle2Icon className="h-5 w-5 text-green-500" />
      ) : (
        <AlertCircleIcon className="h-5 w-5" />
      )}

      <div>
        <AlertTitle className={isSuccess ? "text-green-400" : ""}>
          {title}
        </AlertTitle>

        {description && <AlertDescription>{description}</AlertDescription>}
      </div>
    </Alert>
  );
}
