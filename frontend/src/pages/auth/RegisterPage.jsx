import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../api/http";
import { Alert } from "../../components/Alert";
import { useAuth } from "../../hooks/useAuth";

export function RegisterPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "USER",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await authApi.post("/api/auth/register", form);
      login({ token: data.token, user: data.user });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible registrar la cuenta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Crear cuenta</h1>
        <p>Registra un nuevo usuario para comenzar a usar la plataforma.</p>
        <Alert message={error} />
        <label>
          Nombre completo
          <input name="fullName" value={form.fullName} onChange={handleChange} required />
        </label>
        <label>
          Correo
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Contraseña
          <input
            name="password"
            type="password"
            minLength="6"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Rol
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </label>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Registrando..." : "Registrarse"}
        </button>
        <p className="helper-text">
          ¿Ya tienes cuenta? <Link to="/login">Volver al login</Link>
        </p>
      </form>
    </div>
  );
}

