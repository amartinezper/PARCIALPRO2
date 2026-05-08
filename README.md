# Carwash System

Sistema full stack para la gestion de un lavadero de carros con microservicios, autenticacion JWT, frontend React, Docker y publicacion mediante Dev Tunnels.

## Caracteristicas principales

- Backend con 2 microservicios REST en Spring Boot.
- Autenticacion y autorizacion con JWT.
- Registro y login de usuarios.
- Roles `ADMIN` y `USER`.
- Arquitectura en capas: `Controller`, `Service`, `Repository`, `Model`, `DTO`.
- Persistencia separada:
  - `auth-service` con MySQL.
  - `carwash-service` con PostgreSQL.
- Frontend React con paneles por rol.
- Dockerizacion completa para desarrollo y produccion.
- Preparado para subir a GitHub y publicar localmente con Dev Tunnels.

## Tecnologias usadas

### Backend

- Java 17
- Spring Boot 3
- Spring Security
- JWT (`jjwt`)
- Spring Data JPA
- MySQL 8
- PostgreSQL 16

### Frontend

- React 18
- Vite
- Axios
- React Router
- Nginx

### Infraestructura

- Docker
- Docker Compose
- Dev Tunnels
- Nginx reverse proxy

## Arquitectura del sistema

```text
Frontend React + Nginx
        |
        | HTTP / JWT
        v
------------------------------------------------
| auth-service (Spring Boot) -> MySQL          |
| carwash-service (Spring Boot) -> PostgreSQL  |
------------------------------------------------
```

### Microservicios

#### `auth-service`

Responsable de:

- Registro de usuarios.
- Login.
- Generacion de JWT.
- CRUD de usuarios.
- Control de roles `ADMIN` y `USER`.

#### `carwash-service`

Responsable de:

- CRUD de vehiculos.
- CRUD de servicios de lavado.
- CRUD de reservas.
- Estados de reserva:
  - `PENDIENTE`
  - `EN_PROCESO`
  - `FINALIZADA`
  - `CANCELADA`

### Seguridad

- Todos los endpoints protegidos usan JWT.
- El token incluye:
  - `userId`
  - `email`
  - `role`
- `ADMIN` puede gestionar todo.
- `USER` solo puede gestionar sus propios vehiculos y reservas.
- `USER` puede consultar servicios y crear reservas.
- `ADMIN` puede crear, editar y eliminar servicios de lavado.

## Estructura del proyecto

```text
carwash-system/
├── auth-service/
├── carwash-service/
├── frontend/
├── nginx/
├── docker-compose.yml
├── docker-compose.prod.yml
├── .env.example
└── README.md
```

## Usuarios de prueba

- `admin@lavadero.com` / `admin123`
- `user@lavadero.com` / `user123`

## Datos iniciales

### Usuarios seed

- Administrador:
  - correo: `admin@lavadero.com`
  - contraseña: `admin123`
  - rol: `ADMIN`
- Usuario demo:
  - correo: `user@lavadero.com`
  - contraseña: `user123`
  - rol: `USER`

### Servicios seed

- Lavado basico
- Lavado premium
- Lavado de motor
- Polichado
- Aspirado interno

## Variables de entorno

Copia `.env.example` como `.env` y ajusta los valores.

```env
JWT_SECRET=change_this_super_secret_key_1234567890
JWT_EXPIRATION=86400000

AUTH_DB_HOST=mysql
AUTH_DB_PORT=3306
AUTH_DB_NAME=authdb
AUTH_DB_USER=authuser
AUTH_DB_PASSWORD=authpass
AUTH_PORT=8081
AUTH_CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost,https://*.devtunnels.ms,https://*.github.dev

CARWASH_DB_HOST=postgres
CARWASH_DB_PORT=5432
CARWASH_DB_NAME=carwashdb
CARWASH_DB_USER=carwashuser
CARWASH_DB_PASSWORD=carwashpass
CARWASH_PORT=8082
AUTH_SERVICE_URL=http://auth-service:8081
CARWASH_CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost,https://*.devtunnels.ms,https://*.github.dev

VITE_AUTH_API_URL=http://localhost:8081
VITE_CARWASH_API_URL=http://localhost:8082

MYSQL_ROOT_PASSWORD=rootpass
```

## Endpoints principales

### Auth Service

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users`
- `GET /api/users/{id}`
- `PUT /api/users/{id}`
- `DELETE /api/users/{id}`

### Carwash Service

#### Vehiculos

- `GET /api/vehicles`
- `GET /api/vehicles/{id}`
- `POST /api/vehicles`
- `PUT /api/vehicles/{id}`
- `DELETE /api/vehicles/{id}`

#### Servicios de lavado

- `GET /api/services`
- `GET /api/services/{id}`
- `POST /api/services`
- `PUT /api/services/{id}`
- `DELETE /api/services/{id}`

#### Reservas

- `GET /api/reservations`
- `GET /api/reservations/{id}`
- `POST /api/reservations`
- `PUT /api/reservations/{id}`
- `DELETE /api/reservations/{id}`

## Como correr localmente con Docker

### Requisitos

- Docker Desktop
- Docker Compose

### Pasos

1. Entra a la carpeta del proyecto:

```bash
cd carwash-system
```

2. Crea el archivo `.env` a partir de `.env.example`.

3. Levanta todo:

```bash
docker-compose up --build
```

4. Accede a los servicios:

- Frontend: [http://localhost:3000](http://localhost:3000)
- Auth Service: [http://localhost:8081](http://localhost:8081)
- Carwash Service: [http://localhost:8082](http://localhost:8082)

## Como probar endpoints

### 1. Login

```bash
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@lavadero.com\",\"password\":\"admin123\"}"
```

### 2. Usar el token

Guarda el `token` retornado y luego prueba, por ejemplo:

```bash
curl http://localhost:8082/api/services \
  -H "Authorization: Bearer TU_TOKEN"
```

### 3. Crear vehiculo

```bash
curl -X POST http://localhost:8082/api/vehicles \
  -H "Authorization: Bearer TU_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"brand\":\"Mazda\",\"model\":\"3\",\"plate\":\"ABC123\",\"color\":\"Rojo\"}"
```

## Frontend funcional incluido

La aplicacion React incluye:

- Login.
- Registro.
- Persistencia del JWT en `localStorage`.
- Navbar.
- Cierre de sesion.
- Vistas por rol.
- CRUD visible en interfaz.
- Formularios.
- Tablas.
- Manejo de errores.

### Vistas ADMIN

- Gestion de usuarios.
- Gestion de vehiculos.
- Gestion de servicios.
- Gestion de reservas.

### Vistas USER

- Mis vehiculos.
- Mis reservas.
- Crear reserva.
- Ver servicios disponibles.

## Docker en produccion

### Archivos incluidos

- `docker-compose.prod.yml`
- `nginx/nginx.conf`
- `frontend/nginx.conf`
- `frontend/docker-entrypoint.sh`

### Idea de despliegue

- Todo corre en tu maquina local con Docker.
- Nginx publica frontend y APIs bajo un solo puerto `80`.
- Dev Tunnel comparte esa unica URL publica.

## Publicacion con Dev Tunnels

### Archivo recomendado

Usa `docker-compose.devtunnel.yml` para publicar una sola URL:

- Frontend y APIs salen por `http://localhost`
- El frontend consume las APIs por la misma URL con rutas `/api/...`
- CORS acepta `*.devtunnels.ms`

### 1. Preparar variables

```bash
cp .env.example .env
```

Para Dev Tunnels puedes dejar:

```env
VITE_AUTH_API_URL=
VITE_CARWASH_API_URL=
AUTH_CORS_ALLOWED_ORIGINS=http://localhost,http://localhost:3000,https://*.devtunnels.ms,https://*.github.dev
CARWASH_CORS_ALLOWED_ORIGINS=http://localhost,http://localhost:3000,https://*.devtunnels.ms,https://*.github.dev
```

### 2. Levantar el stack

```bash
docker compose -f docker-compose.devtunnel.yml up --build -d
```

### 3. Verificar

```bash
docker compose -f docker-compose.devtunnel.yml ps
```

### 4. Iniciar el tunnel

```bash
code tunnel --name carwash-system --accept-server-license-terms
```

### 5. Revisar estado del tunnel

```bash
code tunnel status
```

### URL esperada

La URL publica exacta la entrega `code tunnel`, pero el consumo esperado queda asi:

- Frontend: `https://TU-TUNNEL.devtunnels.ms`
- Auth: `https://TU-TUNNEL.devtunnels.ms/api/auth/login`
- Usuarios: `https://TU-TUNNEL.devtunnels.ms/api/users`
- Vehiculos: `https://TU-TUNNEL.devtunnels.ms/api/vehicles`
- Servicios: `https://TU-TUNNEL.devtunnels.ms/api/services`
- Reservas: `https://TU-TUNNEL.devtunnels.ms/api/reservations`

## Produccion sin localhost

Con `docker-compose.devtunnel.yml` el frontend usa la misma URL publica del tunnel y no depende de `localhost` en el navegador remoto.

## Como subir a GitHub

Dentro de `carwash-system`:

```bash
git init
git add .
git commit -m "Initial full stack carwash system"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

## Notas de configuracion

- `auth-service` y `carwash-service` comparten el mismo `JWT_SECRET`.
- El frontend genera `env.js` al iniciar el contenedor para cambiar URLs sin recompilar.
- El reverse proxy de `nginx/nginx.conf` enruta frontend y APIs desde una sola URL publica.

## Mejoras futuras recomendadas

- Agregar gateway API formal.
- Agregar tests unitarios e integracion.
- Agregar refresh tokens.
- Agregar observabilidad con Prometheus/Grafana.
- Agregar HTTPS con Nginx + Certbot.
