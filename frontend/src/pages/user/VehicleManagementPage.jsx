import { useEffect, useState } from "react";
import { carwashApi } from "../../api/http";
import { Alert } from "../../components/Alert";
import { DataTable } from "../../components/DataTable";
import { FormCard } from "../../components/FormCard";
import { Loading } from "../../components/Loading";
import { PageHeader } from "../../components/PageHeader";

const emptyForm = {
  id: null,
  brand: "",
  model: "",
  plate: "",
  color: "",
  userId: "",
  ownerEmail: "",
};

export function VehicleManagementPage({ isAdmin = false }) {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadVehicles = async () => {
    try {
      const { data } = await carwashApi.get("/api/vehicles");
      setVehicles(data);
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible cargar vehiculos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const resetForm = () => setForm(emptyForm);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      ...form,
      userId: form.userId ? Number(form.userId) : undefined,
    };

    try {
      if (form.id) {
        await carwashApi.put(`/api/vehicles/${form.id}`, payload);
        setSuccess("Vehiculo actualizado correctamente");
      } else {
        await carwashApi.post("/api/vehicles", payload);
        setSuccess("Vehiculo creado correctamente");
      }
      resetForm();
      loadVehicles();
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible guardar el vehiculo");
    }
  };

  const handleDelete = async (id) => {
    try {
      await carwashApi.delete(`/api/vehicles/${id}`);
      setSuccess("Vehiculo eliminado correctamente");
      loadVehicles();
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible eliminar el vehiculo");
    }
  };

  if (loading) return <Loading />;

  return (
    <section>
      <PageHeader
        title={isAdmin ? "Gestion de vehiculos" : "Mis vehiculos"}
        description={
          isAdmin
            ? "CRUD completo de vehiculos para cualquier usuario."
            : "Administra los vehiculos asociados a tu cuenta."
        }
      />
      <Alert type="success" message={success} />
      <Alert message={error} />

      <div className="grid two-columns">
        <FormCard title={form.id ? "Editar vehiculo" : "Registrar vehiculo"}>
          <form className="form-grid" onSubmit={handleSubmit}>
            <input name="brand" placeholder="Marca" value={form.brand} onChange={handleChange} required />
            <input name="model" placeholder="Modelo" value={form.model} onChange={handleChange} required />
            <input name="plate" placeholder="Placa" value={form.plate} onChange={handleChange} required />
            <input name="color" placeholder="Color" value={form.color} onChange={handleChange} required />
            {isAdmin && (
              <>
                <input name="userId" type="number" placeholder="ID del propietario" value={form.userId} onChange={handleChange} />
                <input name="ownerEmail" placeholder="Correo del propietario" value={form.ownerEmail} onChange={handleChange} />
              </>
            )}
            <div className="form-actions">
              <button className="btn" type="submit">Guardar</button>
              <button className="btn btn-secondary" type="button" onClick={resetForm}>Limpiar</button>
            </div>
          </form>
        </FormCard>

        <DataTable
          columns={[
            { key: "brand", label: "Marca" },
            { key: "model", label: "Modelo" },
            { key: "plate", label: "Placa" },
            { key: "color", label: "Color" },
            ...(isAdmin ? [{ key: "ownerEmail", label: "Propietario" }] : []),
            {
              key: "actions",
              label: "Acciones",
              render: (row) => (
                <div className="table-actions">
                  <button className="btn btn-small" onClick={() => setForm({ ...row, userId: row.userId ?? "", ownerEmail: row.ownerEmail ?? "" })}>Editar</button>
                  <button className="btn btn-small btn-danger" onClick={() => handleDelete(row.id)}>Eliminar</button>
                </div>
              ),
            },
          ]}
          rows={vehicles}
        />
      </div>
    </section>
  );
}

