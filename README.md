# ⚽ MundialPro

MundialPro es una plataforma web Full-Stack diseñada para que los usuarios predigan y compitan con los resultados de los partidos del Mundial de Fútbol (World Cup 2026). Permite a los usuarios registrarse, unirse a salas privadas con amigos, acumular puntos y rachas por acertar resultados y visualizar un ranking en tiempo real. 

Además, cuenta con un panel de administración completo para gestionar partidos, resultados, usuarios y métricas globales.

---

## 🛠️ Stack Tecnológico

El proyecto utiliza una arquitectura moderna separada en cliente y servidor, orquestada y contenerizada en Docker.

### Frontend
- **Framework:** Next.js (App Router)
- **UI & Estilo:** React, Tailwind CSS
- **Estado Global:** Zustand (con persistencia local)
- **Data Fetching:** Axios, Tanstack React Query

### Backend
- **Framework:** NestJS (Node.js)
- **Base de Datos:** PostgreSQL 15
- **ORM:** Prisma ORM
- **Seguridad:** Passport, JWT Auth, Bcrypt

### Infraestructura y Despliegue
- **Contenedores:** Docker & Docker Compose
- **Balanceador/Proxy:** Nginx
- **Pruebas de Estrés:** Grafana k6

---

## 📂 Estructura del Proyecto

```text
/mundialpro_proyecto
│
├── /backend/              # API Rest en NestJS
│   ├── /prisma/           # Esquemas y Seeders de la DB
│   └── /src/              # Controladores y lógica de negocio
│
├── /frontend/             # Aplicación web Next.js
│   └── /src/app/          # Rutas, Componentes, Store y Servicios
│
├── docker-compose.yml     # Orquestación de contenedores
├── nginx.conf             # Configuración del proxy inverso y balanceo
├── stress.js              # Script para pruebas de carga
└── README.md              # Documentación del proyecto
```

---

## 🚀 Cómo Ejecutar el Proyecto (Local)

El proyecto está 100% dockerizado para facilitar su levantamiento sin necesidad de instalar dependencias locales de Node.js o PostgreSQL.

### Prerrequisitos
Asegúrate de tener instalados:
- **Docker**
- **Docker Compose**

### Pasos de Instalación
1. Ubícate en la raíz del proyecto desde tu terminal.
2. Ejecuta el siguiente comando para construir las imágenes y levantar los contenedores:
   ```bash
   docker compose up --build
   ```
3. La base de datos, el backend y el frontend se inicializarán automáticamente. Durante el inicio, el script de inicialización (`seed.ts`) creará los equipos base del Mundial 2026 y un usuario administrador por defecto.

### Accesos
Una vez que el terminal muestre que los servicios están listos, la aplicación completa estará unificada a través de Nginx en el puerto 80.

- **Aplicación Web:** Abre en tu navegador `http://localhost/`
- **Credenciales del Administrador (Generadas por defecto):**
  - **Correo:** `admin@mundialpro.com`
  - **Contraseña:** `admin123`

*(Nota: Al iniciar sesión como Administrador, el sistema te redirigirá automáticamente a la URL `/admin/dashboard` para acceder a la gestión interna).*

---

## ⚙️ Arquitectura de Escalamiento Horizontal

Para garantizar la alta disponibilidad, **Nginx** actúa como *Reverse Proxy* y balanceador de carga (`nginx.conf`). Todas las peticiones al `/api/` son reenviadas a los nodos de NestJS (`backend:3000`).
Si la demanda crece, el sistema puede escalar creando múltiples instancias del backend:
```bash
docker compose up --scale backend=3
```
Nginx distribuirá transparentemente el tráfico entre ellas mediante Round-Robin utilizando la resolución de DNS interna de Docker.

---

## 📊 Pruebas de Estrés (Stress Testing)

Para validar el rendimiento y resiliencia del servidor, el repositorio incluye un plan de pruebas mediante **k6** (`stress-safe.js`). 
La configuración simula picos de **hasta 50 usuarios recurrentes simultáneos** golpeando la base de datos bajo límites de tiempo de respuesta muy estrictos (<500ms), asegurando que la arquitectura responda adecuadamente antes de llegar a producción.

Para ejecutar la prueba localmente mediante Docker:
```bash
docker run --rm -v "%cd%:/scripts" grafana/k6 run /scripts/stress-safe.js
```
*(Si usas PowerShell o Linux, adapta `%cd%` por `$PWD` o `$(pwd)` correspondientemente).*