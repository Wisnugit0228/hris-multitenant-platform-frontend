import api from "@/api/axios";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@radix-ui/react-label";

import { useEffect, useState } from "react";

export default function AddRolePermissionForm({
  roleId,
  rolePermissions = [],
  onSuccess,
  onClose,
}) {
  const [permissionId, setPermissionId] = useState("");
  const [permissions, setPermissions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/role-permissions`, {
        role_id: roleId,
        permission_id: permissionId,
      });
      onSuccess?.();
      onClose?.();
    } catch (error) {
      setError(error.response.data.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const getPermissions = async () => {
    try {
      const res = await api.get("/permissions");
      setPermissions(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPermissions();
  }, []);

  const filteredPermissions = permissions.filter(
    (p) => !rolePermissions.some((rp) => rp.id === p.id),
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        {error && (
          <p className="mt-4 text-sm text-red-400 text-center">{error}</p>
        )}
      </div>

      <div>
        <Label className="mb-2">Permissions</Label>
        <Select value={permissionId} onValueChange={setPermissionId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a permission" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {filteredPermissions.map((permission) => (
                <SelectItem key={permission.id} value={permission.id}>
                  {permission.module}:{permission.action}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>

        <Button type="submit" disabled={loading}>
          {loading ? "loading..." : "Save"}
        </Button>
      </div>
    </form>
  );
}
