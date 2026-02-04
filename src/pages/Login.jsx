import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/login`,
        { email, password },
        { withCredentials: true },
      );
      localStorage.setItem("accessToken", res.data.data.access_token);
      const token = res.data.data.access_token;

      const roles = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/users/myuser`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      localStorage.setItem("roles", JSON.stringify(roles.data.data.roles));

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0b1d4d] to-[#0a1435] overflow-hidden">
      {/* WAVE BACKGROUND */}
      <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-t-[100%] opacity-30" />

      {/* LOGIN CARD */}
      <Card className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-md border-white/10 text-white shadow-xl">
        <CardContent className="p-8">
          <h1 className="text-2xl font-semibold text-center">
            Here you can Login
          </h1>
          {/* <p className="text-sm text-white/70 text-center mt-1">
            Let’s join us :)
          </p> */}

          {error && (
            <p className="mt-4 text-sm text-red-400 text-center">{error}</p>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1">
              <Label className="text-white/80">Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-white/80">Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90"
            >
              {loading ? "Loading..." : "LOGIN"}
            </Button>
          </form>

          <p className="text-xs text-center text-white/60 mt-4 cursor-pointer hover:underline">
            Forgot your password?
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
