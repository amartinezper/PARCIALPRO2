import { useAuth } from "../../hooks/useAuth";
import { PageHeader } from "../../components/PageHeader";

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <section>
      <PageHeader
        title={`Bienvenido, ${user?.fullName}`}
        description="Panel principal del sistema de gestion del lavadero."
      />

      <div className="grid two-columns">
        <article className="panel">
          <h2>Accesos rapidos</h2>
          <ul className="simple-list">
            <li>Consulta servicios disponibles y tarifas.</li>
            <li>Gestiona vehiculos y reservas con seguridad JWT.</li>
            <li>Trabaja con permisos diferenciados para ADMIN y USER.</li>
          </ul>
        </article>
        <article className="panel accent">
          <h2>Estado de sesion</h2>
          <p>Correo: {user?.email}</p>
          <p>Rol: {user?.role}</p>
          <p>La interfaz cambia automaticamente segun tu perfil.</p>
        </article>
      </div>
    </section>
  );
}

