"use client";

import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-900 to-slate-950 px-4">
      <Card className="w-full max-w-md bg-slate-900/70 border-slate-800 backdrop-blur shadow-xl">
        <CardContent className="p-8 text-center">
          {/* ICON */}
          <div className="mb-4 text-6xl">🚧</div>

          {/* TITLE */}
          <h1 className="text-6xl font-extrabold text-white">404</h1>
          <h2 className="mt-2 text-xl font-semibold text-slate-200">
            Page Not Found
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-4 text-sm text-slate-400">
            Halaman yang Anda cari tidak ditemukan atau Anda tidak memiliki
            akses ke halaman ini.
          </p>

          {/* ACTION */}
          <div className="mt-6 flex flex-col gap-3">
            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali
            </Button>

            <Button
              className="w-full gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90"
              onClick={() => navigate("/dashboard")}
            >
              <Home className="h-4 w-4" />
              Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
