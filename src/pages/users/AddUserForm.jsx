import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import api from "@/api/axios";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AddUserForm({ onSuccess, onClose, onAlert }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [employeeCode, setEmployeeCode] = useState("");
  const [fullName, setFullName] = useState("");
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("");
  const [joinDate, setJoinDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [roles, setRoles] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/users", {
        email,
        password,
        role_name: role,
        employee_code: employeeCode,
        full_name: fullName,
        position,
        department,
        join_date: joinDate ? format(joinDate, "yyyy-MM-dd") : null,
      });
      onSuccess?.();
      onClose?.();
      onAlert?.();
      await onSuccess();
    } catch (error) {
      setError(error.response.data.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const getRoles = async () => {
    try {
      const res = await api.get("/roles");
      setRoles(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRoles();
  }, []);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        {error && (
          <p className="mt-4 text-sm text-red-400 text-center">{error}</p>
        )}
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

      <div>
        <Label className="mb-2">Role</Label>
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {roles.map((role) => (
                <SelectItem value={role.name}>{role.name}</SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="mb-2">Full Name</Label>
        <Input
          required
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
      </div>

      <div>
        <Label className="mb-2">Employee Code</Label>
        <Input
          required
          type="text"
          value={employeeCode}
          onChange={(e) => setEmployeeCode(e.target.value)}
        />
      </div>

      <div>
        <Label className="mb-2">Position</Label>
        <Input
          required
          type="text"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />
      </div>

      <div>
        <Label className="mb-2">Departement</Label>
        <Input
          required
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
      </div>

      <div>
        <Field>
          <FieldLabel>Join Date</FieldLabel>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "w-full justify-start font-normal",
                  !joinDate && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {joinDate ? format(joinDate, "PPP") : "Select date"}
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0">
              <Calendar
                required
                mode="single"
                selected={joinDate}
                onSelect={setJoinDate}
                captionLayout="dropdown"
                disabled={(date) => date > new Date()} // optional: no future date
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </Field>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>

        <Button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Add User"}
        </Button>
      </div>
    </form>
  );
}
