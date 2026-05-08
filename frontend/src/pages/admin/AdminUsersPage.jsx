import { useEffect, useState } from "react";
import { authApi } from "../../api/http";
import { Alert } from "../../components/Alert";
import { DataTable } from "../../components/DataTable";
import { FormCard } from "../../components/FormCard";
import { Loading } from "../../components/Loading";
import { PageHeader } from "../../components/PageHeader";

const emptyForm = {
  id: null,
  fullName: "",
  email: "",
  password: "",
  role: "USER",
  active: true,
};

export function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadUsers = async () => {
    try {
      const { data } = await authApi.get("/api/users");
      setUsers(data);
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible cargar usuarios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (event) => {
    const value =
      event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm({ ...form, [event.target.name]: value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setSuccess("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    try {
      if (form.id) {
        await authApi.put(`/api/users/${form.id}`, form);
        setSuccess("Usuario actualizado correctamente");
      } else {
        await authApi.post("/api/auth/register", form);
        setSuccess("Usuario creado correctamente");
      }
      resetForm();
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible guardar el usuario");
    }
  };

  const handleEdit = (user) => {
    setForm({ ...user, password: "" });
    setError("");
    setSuccess("");
  };

  const handleDelete = async (id) => {
    try {
      await authApi.delete(`/api/users/${id}`);
      setSuccess("Usuario eliminado correctamente");
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible eliminar el usuario");
    }
  };

  if (loading) return <Loading />;

  return (
    <section>
      <PageHeader title="Gestion de usuarios" description="CRUD de usuarios y roles del sistema." />
      <Alert type="success" message={success} />
      <Alert message={error} />

      <div className="grid two-columns">
        <FormCard title={form.id ? "Editar usuario" : "Crear usuario"}>
          <form className="form-grid" onSubmit={handleSubmit}>
            <input name="fullName" placeholder="Nombre completo" value={form.fullName} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Correo" value={form.email} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Contraseña" value={form.password} onChange={handleChange} minLength="6" />
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="ADMIN">ADMIN</option>
              <option value="USER">USER</option>
            </select>
            <label className="checkbox">
              <input name="active" type="checkbox" checked={form.active} onChange={handleChange} />
              Activo
            </label>
            <div className="form-actions">
              <button className="btn" type="submit">Guardar</button>
              <button className="btn btn-secondary" type="button" onClick={resetForm}>Limpiar</button>
            </div>
          </form>
        </FormCard>

        <DataTable
          columns={[
            { key: "fullName", label: "Nombre" },
            { key: "email", label: "Correo" },
            { key: "role", label: "Rol" },
            {
              key: "active",
              label: "Estado",
              render: (row) => <span className={`pill ${row.active ? "success" : "muted"}`}>{row.active ? "Activo" : "Inactivo"}</span>,
            },
            {
              key: "actions",
              label: "Acciones",
              render: (row) => (
                <div className="table-actions">
                  <button className="btn btn-small" onClick={() => handleEdit(row)}>Editar</button>
                  <button className="btn btn-small btn-danger" onClick={() => handleDelete(row.id)}>Eliminar</button>
                </div>
              ),
            },
          ]}
          rows={users}
        />
      </div>
    </section>
  );
}

