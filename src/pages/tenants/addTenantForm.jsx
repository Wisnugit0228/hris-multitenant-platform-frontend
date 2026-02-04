import api from "@/api/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function AddTenantForm({ onSuccess, onClose }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [nameTenant, setNameTenant] = useState("");
  const [domain, setDomain] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/users/register", {
        tenant_name: nameTenant,
        tenant_domain: domain,
        email,
        password,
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
        <Label className="mb-2">Tenant Name</Label>
        <Input
          required
          type="text"
          value={nameTenant}
          onChange={(e) => setNameTenant(e.target.value)}
        />
      </div>

      <div>
        <Label className="mb-2">Domain</Label>
        <Input
          required
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
        />
      </div>

      <div>
        <Label className="mb-2">Email</Label>
        <Input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <Label className="mb-2">Password</Label>
        <Input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>

        <Button type="submit" disabled={loading}>
          {loading ? "Loading..." : "save"}
        </Button>
      </div>
    </form>
  );
}
