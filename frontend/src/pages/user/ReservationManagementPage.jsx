import { useEffect, useState } from "react";
import { carwashApi } from "../../api/http";
import { Alert } from "../../components/Alert";
import { DataTable } from "../../components/DataTable";
import { FormCard } from "../../components/FormCard";
import { Loading } from "../../components/Loading";
import { PageHeader } from "../../components/PageHeader";

const emptyForm = {
  id: null,
  vehicleId: "",
  washServiceId: "",
  reservationDate: "",
  status: "PENDIENTE",
  notes: "",
  userId: "",
  userEmail: "",
};

export function ReservationManagementPage({ isAdmin = false }) {
  const [reservations, setReservations] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = async () => {
    try {
      const [reservationsRes, vehiclesRes, servicesRes] = await Promise.all([
        carwashApi.get("/api/reservations"),
        carwashApi.get("/api/vehicles"),
        carwashApi.get("/api/services"),
      ]);
      setReservations(reservationsRes.data);
      setVehicles(vehiclesRes.data);
      setServices(servicesRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible cargar reservas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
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
      vehicleId: Number(form.vehicleId),
      washServiceId: Number(form.washServiceId),
      userId: form.userId ? Number(form.userId) : undefined,
    };

    try {
      if (form.id) {
        await carwashApi.put(`/api/reservations/${form.id}`, payload);
        setSuccess("Reserva actualizada correctamente");
      } else {
        await carwashApi.post("/api/reservations", payload);
        setSuccess("Reserva creada correctamente");
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible guardar la reserva");
    }
  };

  const handleDelete = async (id) => {
    try {
      await carwashApi.delete(`/api/reservations/${id}`);
      setSuccess("Reserva eliminada correctamente");
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible eliminar la reserva");
    }
  };

  if (loading) return <Loading />;

  return (
    <section>
      <PageHeader
        title={isAdmin ? "Gestion de reservas" : "Mis reservas"}
        description={
          isAdmin
            ? "Controla todas las reservas y sus estados operativos."
            : "Consulta y administra tus reservas de lavado."
        }
      />
      <Alert type="success" message={success} />
      <Alert message={error} />

      <div className="grid two-columns">
        <FormCard title={form.id ? "Editar reserva" : "Crear reserva"}>
          <form className="form-grid" onSubmit={handleSubmit}>
            <select name="vehicleId" value={form.vehicleId} onChange={handleChange} required>
              <option value="">Selecciona un vehiculo</option>
              {vehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.plate} - {vehicle.brand} {vehicle.model}
                </option>
              ))}
            </select>
            <select name="washServiceId" value={form.washServiceId} onChange={handleChange} required>
              <option value="">Selecciona un servicio</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
            <input
              name="reservationDate"
              type="datetime-local"
              value={form.reservationDate}
              onChange={handleChange}
              required
            />
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="PENDIENTE">PENDIENTE</option>
              <option value="EN_PROCESO">EN_PROCESO</option>
              <option value="FINALIZADA">FINALIZADA</option>
              <option value="CANCELADA">CANCELADA</option>
            </select>
            <textarea name="notes" placeholder="Notas" value={form.notes} onChange={handleChange} />
            {isAdmin && (
              <>
                <input name="userId" type="number" placeholder="ID de usuario" value={form.userId} onChange={handleChange} />
                <input name="userEmail" placeholder="Correo del usuario" value={form.userEmail} onChange={handleChange} />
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
            {
              key: "vehicle",
              label: "Vehiculo",
              render: (row) => `${row.vehicle?.plate} - ${row.vehicle?.brand} ${row.vehicle?.model}`,
            },
            {
              key: "washService",
              label: "Servicio",
              render: (row) => row.washService?.name,
            },
            { key: "reservationDate", label: "Fecha" },
            { key: "status", label: "Estado" },
            ...(isAdmin ? [{ key: "userEmail", label: "Usuario" }] : []),
            {
              key: "actions",
              label: "Acciones",
              render: (row) => (
                <div className="table-actions">
                  <button
                    className="btn btn-small"
                    onClick={() =>
                      setForm({
                        id: row.id,
                        vehicleId: row.vehicle?.id?.toString() || "",
                        washServiceId: row.washService?.id?.toString() || "",
                        reservationDate: row.reservationDate?.slice(0, 16) || "",
                        status: row.status,
                        notes: row.notes || "",
                        userId: row.userId?.toString() || "",
                        userEmail: row.userEmail || "",
                      })
                    }
                  >
                    Editar
                  </button>
                  <button className="btn btn-small btn-danger" onClick={() => handleDelete(row.id)}>
                    Eliminar
                  </button>
                </div>
              ),
            },
          ]}
          rows={reservations}
        />
      </div>
    </section>
  );
}

