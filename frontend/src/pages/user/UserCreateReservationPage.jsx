import { useEffect, useState } from "react";
import { carwashApi } from "../../api/http";
import { Alert } from "../../components/Alert";
import { FormCard } from "../../components/FormCard";
import { Loading } from "../../components/Loading";
import { PageHeader } from "../../components/PageHeader";

export function UserCreateReservationPage() {
  const [vehicles, setVehicles] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    vehicleId: "",
    washServiceId: "",
    reservationDate: "",
    notes: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [vehiclesRes, servicesRes] = await Promise.all([
          carwashApi.get("/api/vehicles"),
          carwashApi.get("/api/services"),
        ]);
        setVehicles(vehiclesRes.data);
        setServices(servicesRes.data);
      } catch (err) {
        setError(err.response?.data?.message || "No fue posible cargar la informacion");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      await carwashApi.post("/api/reservations", {
        ...form,
        vehicleId: Number(form.vehicleId),
        washServiceId: Number(form.washServiceId),
      });
      setSuccess("Reserva creada correctamente");
      setForm({
        vehicleId: "",
        washServiceId: "",
        reservationDate: "",
        notes: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "No fue posible crear la reserva");
    }
  };

  if (loading) return <Loading />;

  return (
    <section>
      <PageHeader title="Crear reserva" description="Reserva un servicio de lavado para uno de tus vehiculos." />
      <Alert type="success" message={success} />
      <Alert message={error} />
      <FormCard title="Nueva reserva">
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
                {service.name} - ${service.price}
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
          <textarea name="notes" placeholder="Notas opcionales" value={form.notes} onChange={handleChange} />
          <div className="form-actions">
            <button className="btn" type="submit">Crear reserva</button>
          </div>
        </form>
      </FormCard>
    </section>
  );
}

