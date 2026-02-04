import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import "./index.css";
import Dashboard from "./pages/Dahboard";
import Employees from "./pages/employees/Employees";
import ProtectedRoute from "./middlewares/ProtectedRoute";
import GuestRoute from "./middlewares/GuestRoute";
import { Navigate } from "react-router-dom";
import Users from "./pages/users/Users";
import ProtectedRole from "./middlewares/ProtectedRole";
import NotFound from "./components/layouts/Forbiden";
import Roles from "./pages/roles/Roles";
import Tenants from "./pages/tenants/tenants";
import Permissions from "./pages/permissions/Permissions";
import RolesGlobal from "./pages/roles-global/Roles-global";
import Departements from "./pages/depertements/Departements";

document.documentElement.classList.add("dark");

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route
        path="/login"
        element={
          <GuestRoute>
            <Login />
          </GuestRoute>
        }
      />
      {/* <Route path="/login" element={<Login />} /> */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employees"
        element={
          <ProtectedRoute>
            <ProtectedRole allowedRoles={["admin"]}>
              <Employees />
            </ProtectedRole>
          </ProtectedRoute>
        }
      />
      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <ProtectedRole allowedRoles={["admin"]}>
              <Users />
            </ProtectedRole>
          </ProtectedRoute>
        }
      />
      <Route
        path="/roles"
        element={
          <ProtectedRoute>
            <ProtectedRole allowedRoles={["admin"]}>
              <Roles />
            </ProtectedRole>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tenants"
        element={
          <ProtectedRoute>
            <ProtectedRole allowedRoles={["super admin"]}>
              <Tenants />
            </ProtectedRole>
          </ProtectedRoute>
        }
      />
      <Route
        path="/permissions"
        element={
          <ProtectedRoute>
            <ProtectedRole allowedRoles={["super admin"]}>
              <Permissions />
            </ProtectedRole>
          </ProtectedRoute>
        }
      />
      <Route
        path="/roles-global"
        element={
          <ProtectedRoute>
            <ProtectedRole allowedRoles={["super admin"]}>
              <RolesGlobal />
            </ProtectedRole>
          </ProtectedRoute>
        }
      />
      <Route
        path="/departements"
        element={
          <ProtectedRoute>
            <ProtectedRole allowedRoles={["hrd"]}>
              <Departements />
            </ProtectedRole>
          </ProtectedRoute>
        }
      />
      <Route path="/404" element={<NotFound />} />
    </Routes>
  </BrowserRouter>,
);
