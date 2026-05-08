import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import { AppLayout } from "./layouts/AppLayout";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";
import { DashboardPage } from "./pages/shared/DashboardPage";
import { AdminUsersPage } from "./pages/admin/AdminUsersPage";
import { AdminVehiclesPage } from "./pages/admin/AdminVehiclesPage";
import { AdminServicesPage } from "./pages/admin/AdminServicesPage";
import { AdminReservationsPage } from "./pages/admin/AdminReservationsPage";
import { UserVehiclesPage } from "./pages/user/UserVehiclesPage";
import { UserReservationsPage } from "./pages/user/UserReservationsPage";
import { UserCreateReservationPage } from "./pages/user/UserCreateReservationPage";
import { ServicesCatalogPage } from "./pages/shared/ServicesCatalogPage";

export default function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/" replace /> : <RegisterPage />}
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="services" element={<ServicesCatalogPage />} />

        <Route
          path="admin/users"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminUsersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/vehicles"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminVehiclesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/services"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminServicesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/reservations"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <AdminReservationsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="my-vehicles"
          element={
            <ProtectedRoute roles={["USER"]}>
              <UserVehiclesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="my-reservations"
          element={
            <ProtectedRoute roles={["USER"]}>
              <UserReservationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="create-reservation"
          element={
            <ProtectedRoute roles={["USER"]}>
              <UserCreateReservationPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
    </Routes>
  );
}

