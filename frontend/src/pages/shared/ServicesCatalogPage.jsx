import { useEffect, useState } from "react";
import { carwashApi } from "../../api/http";
import { Alert } from "../../components/Alert";
import { Loading } from "../../components/Loading";
import { PageHeader } from "../../components/PageHeader";

export function ServicesCatalogPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadServices = async () => {
      try {
        const { data } = await carwashApi.get("/api/services");
        setServices(data);
      } catch (err) {
        setError(err.response?.data?.message || "No fue posible cargar los servicios");
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  return (
    <section>
      <PageHeader
        title="Catalogo de servicios"
        description="Servicios disponibles para lavado, detallado y cuidado del vehiculo."
      />
      <Alert message={error} />
      {loading ? (
        <Loading />
      ) : (
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.id} className="panel service-card">
              <div className="service-card-header">
                <h2>{service.name}</h2>
                <span className={`pill ${service.active ? "success" : "muted"}`}>
                  {service.active ? "Activo" : "Inactivo"}
                </span>
              </div>
              <p>{service.description}</p>
              <strong>${service.price}</strong>
              <span>Duracion: {service.durationMinutes} minutos</span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

