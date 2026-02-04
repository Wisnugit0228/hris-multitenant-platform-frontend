import api from "@/api/axios";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function AddPermissionForm({ onSuccess, onClose }) {
  const [module, setModule] = useState("");
  const [action, setAction] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/permissions", {
        module,
        action,
      });
      onSuccess?.();
      onClose?.();
    } catch (error) {
      setError(error.response.data.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        {error && (
          <p className="mt-4 text-sm text-red-400 text-center">{error}</p>
        )}
      </div>

      <div>
        <Label className="mb-2">Module</Label>
        <Input
          required
          type="text"
          value={module}
          onChange={(e) => setModule(e.target.value)}
        />
      </div>

      <div>
        <Label className="mb-2">Action</Label>
        <Input
          required
          type="text"
          value={action}
          onChange={(e) => setAction(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>

        <Button type="submit" disabled={loading}>
          {loading ? "loading..." : "Add Permission"}
        </Button>
      </div>
    </form>
  );
}
