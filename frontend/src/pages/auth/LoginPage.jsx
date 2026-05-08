import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authApi } from "../../api/http";
import { Alert } from "../../components/Alert";
import { useAuth } from "../../hooks/useAuth";

export function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await authApi.post("/api/auth/login", form);
      login({ token: data.token, user: data.user });
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible iniciar sesion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Lavadero de Carros</h1>
        <p>Ingresa para gestionar usuarios, vehiculos, servicios y reservas.</p>
        <Alert message={error} />
        <label>
          Correo
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Contraseña
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Ingresando..." : "Iniciar sesion"}
        </button>
        <p className="helper-text">
          ¿No tienes cuenta? <Link to="/register">Crear cuenta</Link>
        </p>
        <div className="demo-box">
          <strong>Usuarios demo</strong>
          <span>ADMIN: admin@lavadero.com / admin123</span>
          <span>USER: user@lavadero.com / user123</span>
        </div>
      </form>
    </div>
  );
}

