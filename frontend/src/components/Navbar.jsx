import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div>
        <div className="brand">Lavadero Pro</div>
        <p className="sidebar-subtitle">Gestion operativa y reservas</p>
      </div>

      <nav className="nav-links">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/services">Servicios</NavLink>
        {user?.role === "ADMIN" && (
          <>
            <NavLink to="/admin/users">Usuarios</NavLink>
            <NavLink to="/admin/vehicles">Vehiculos</NavLink>
            <NavLink to="/admin/services">Servicios CRUD</NavLink>
            <NavLink to="/admin/reservations">Reservas</NavLink>
          </>
        )}
        {user?.role === "USER" && (
          <>
            <NavLink to="/my-vehicles">Mis vehiculos</NavLink>
            <NavLink to="/my-reservations">Mis reservas</NavLink>
            <NavLink to="/create-reservation">Crear reserva</NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <strong>{user?.fullName}</strong>
          <span>{user?.email}</span>
          <span className="pill">{user?.role}</span>
        </div>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Cerrar sesion
        </button>
      </div>
    </aside>
  );
}

