import { useEffect, useState } from "react";
import { carwashApi } from "../../api/http";
import { Alert } from "../../components/Alert";
import { DataTable } from "../../components/DataTable";
import { FormCard } from "../../components/FormCard";
import { Loading } from "../../components/Loading";
import { PageHeader } from "../../components/PageHeader";

const emptyForm = {
  id: null,
  name: "",
  description: "",
  price: "",
  durationMinutes: "",
  active: true,
};

export function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadServices = async () => {
    try {
      const { data } = await carwashApi.get("/api/services");
      setServices(data);
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible cargar servicios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleChange = (event) => {
    const value =
      event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm({ ...form, [event.target.name]: value });
  };

  const resetForm = () => setForm(emptyForm);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    const payload = {
      ...form,
      price: Number(form.price),
      durationMinutes: Number(form.durationMinutes),
    };

    try {
      if (form.id) {
        await carwashApi.put(`/api/services/${form.id}`, payload);
        setSuccess("Servicio actualizado correctamente");
      } else {
        await carwashApi.post("/api/services", payload);
        setSuccess("Servicio creado correctamente");
      }
      resetForm();
      loadServices();
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible guardar el servicio");
    }
  };

  const handleDelete = async (id) => {
    try {
      await carwashApi.delete(`/api/services/${id}`);
      setSuccess("Servicio eliminado correctamente");
      loadServices();
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible eliminar el servicio");
    }
  };

  if (loading) return <Loading />;

  return (
    <section>
      <PageHeader title="Gestion de servicios" description="CRUD de servicios de lavado administrado por ADMIN." />
      <Alert type="success" message={success} />
      <Alert message={error} />

      <div className="grid two-columns">
        <FormCard title={form.id ? "Editar servicio" : "Crear servicio"}>
          <form className="form-grid" onSubmit={handleSubmit}>
            <input name="name" placeholder="Nombre" value={form.name} onChange={handleChange} required />
            <textarea name="description" placeholder="Descripcion" value={form.description} onChange={handleChange} required />
            <input name="price" type="number" min="0" step="0.01" placeholder="Precio" value={form.price} onChange={handleChange} required />
            <input name="durationMinutes" type="number" min="1" placeholder="Duracion en minutos" value={form.durationMinutes} onChange={handleChange} required />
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
            { key: "name", label: "Nombre" },
            { key: "price", label: "Precio" },
            { key: "durationMinutes", label: "Duracion" },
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
                  <button className="btn btn-small" onClick={() => setForm({ ...row, price: row.price, durationMinutes: row.durationMinutes })}>Editar</button>
                  <button className="btn btn-small btn-danger" onClick={() => handleDelete(row.id)}>Eliminar</button>
                </div>
              ),
            },
          ]}
          rows={services}
        />
      </div>
    </section>
  );
}

