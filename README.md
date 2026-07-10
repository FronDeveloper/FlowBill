# FlowBill 🧾

Sistema de gestión de proyectos y facturación para agencias creativas y consultoras.

## Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Base de datos**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Gráficas**: Recharts
- **PDF**: jsPDF + jspdf-autotable
- **Email**: Resend
- **Deploy**: Vercel

---

## 🚀 Correr en desarrollo

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.local.example .env.local
```

Edita `.env.local` con tus credenciales de Supabase y Resend.

> **Modo demo**: Si no tienes Supabase configurado aún, la app funciona con datos en memoria. Usa las credenciales demo:
> - Email: `admin@flowbill.co`
> - Contraseña: `demo2026`

### 3. Correr el servidor

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🗄️ Configurar Supabase

### 1. Crear proyecto en [supabase.com](https://supabase.com)

### 2. Ejecutar el schema

En el SQL Editor de Supabase, ejecuta el contenido de `supabase/schema.sql`.

### 3. Cargar datos de prueba

Ejecuta `supabase/seed.sql` para cargar los 8 clientes, 12 proyectos, 35 tareas y 15 facturas ficticias.

### 4. Crear usuario demo

En **Authentication → Users**, crea:
- Email: `admin@flowbill.co`
- Password: `demo2026`

### 5. Actualizar `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
```

---

## 📦 Módulos

| Módulo | Ruta | Descripción |
|--------|------|-------------|
| Dashboard | `/dashboard` | KPIs, gráfica de ingresos, actividad |
| Clientes | `/clients` | CRUD completo con historial |
| Proyectos | `/projects` | Gestión con barra de progreso |
| Kanban | `/kanban` | Tablero drag & drop por proyecto |
| Facturación | `/invoices` | Facturas con vista PDF, IVA 19% |
| Reportes | `/reports` | Gráficas financieras |
| Configuración | `/settings` | Empresa, equipo, plantilla |

---

## 🏗️ Estructura del proyecto

```
src/
├── app/
│   ├── dashboard/page.tsx
│   ├── clients/page.tsx
│   ├── projects/page.tsx
│   ├── kanban/page.tsx
│   ├── invoices/page.tsx
│   ├── reports/page.tsx
│   ├── settings/page.tsx
│   └── login/page.tsx
├── components/
│   ├── ui/          # Badge, Avatar, ProgressBar, Modal
│   └── layout/      # Sidebar, AppLayout
├── lib/
│   ├── supabase/    # client.ts, server.ts
│   ├── utils.ts     # formatCOP, cn, STATUS_LABELS...
│   └── seed-data.ts # Datos ficticios colombianos
└── types/index.ts   # TypeScript types
```

---

## 🔧 Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL de tu proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key pública de Supabase |
| `RESEND_API_KEY` | API key de Resend para emails |
| `NEXT_PUBLIC_APP_URL` | URL de tu app (localhost o dominio) |

---

## 📧 Configurar envío de emails (Resend)

1. Crea cuenta en [resend.com](https://resend.com)
2. Obtén tu API key
3. Agrega al `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxx
   ```
4. El endpoint de envío está en `src/app/api/invoices/send/route.ts`

---

## 🚢 Deploy en Vercel

```bash
npx vercel
```

Agrega las variables de entorno en el dashboard de Vercel.

---

## 📄 SQL Files

- `supabase/schema.sql` — Schema completo con tablas, RLS, triggers y vistas
- `supabase/seed.sql` — Datos ficticios colombianos para desarrollo

---

Hecho con ❤️ para agencias creativas colombianas.

---

## 🌐 Portal del Cliente

FlowBill incluye un portal independiente para que tus clientes vean el avance de sus proyectos, aprueben entregables y descarguen facturas.

### Rutas del portal

| Ruta | Descripción |
|------|-------------|
| `/portal` | Login del cliente |
| `/portal/dashboard` | Resumen: proyectos, alertas, actividad |
| `/portal/projects` | Lista de proyectos con semáforo de salud |
| `/portal/projects?id=XXX` | Detalle: tareas, aprobaciones y comentarios |
| `/portal/invoices` | Facturas con vista y descarga PDF |

### Credenciales demo del portal

Contraseña para todos los clientes: `cliente123`

| Email | Empresa |
|-------|---------|
| agomez@horizonte.com.co | Constructora Horizonte SAS |
| mherrera@novamar.co | Distribuidora NovaMar Ltda |
| scastro@invandinas.com | Inversiones Andinas SA |
| lvargas@santarosa.med.co | Clínica Santa Rosa SAS |

### Funcionalidades del portal

- **Dashboard personalizado** con saludo, KPIs y actividad reciente
- **Semáforo de salud** por proyecto (🟢 En tiempo / 🟡 En riesgo / 🔴 Atrasado)
- **Aprobación de entregables** — el cliente aprueba o solicita cambios con comentario
- **Historial de comentarios** por tarea
- **Vista y descarga de facturas** en formato PDF
- **Alertas automáticas** de facturas vencidas y entregables pendientes

### Acceso desde el panel admin

En el sidebar del panel de administración encontrarás el enlace **"Portal del cliente"** que abre el portal en una nueva pestaña.
