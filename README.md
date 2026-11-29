# FlowBill — Gestión de proyectos y facturación para agencias

Demo funcional del proyecto productivo de Wilson Valencia (tecnólogo en Análisis y Desarrollo de Software, SENA). FlowBill centraliza en una sola plataforma lo que una agencia creativa dispersa entre Excel, Word y WhatsApp: clientes, proyectos, tareas en Kanban, facturación con IVA, reportes financieros y un portal para que el cliente haga seguimiento y apruebe entregables.

**Demo desplegada:** https://flowbill-web.vercel.app/

## Landing comercial (página de inicio)

La portada pública funciona como web de producto (coherente con el Estudio de Mercados del proyecto productivo):

- **Navbar fijo** con anclas: Características · Cómo funciona · Planes · Servicios · Preguntas · Contacto + acceso directo a la demo (`/login`)
- **Planes y precios exactos del estudio**: Básico CO$80.000/mes · Profesional CO$150.000/mes · Empresarial CO$300.000/mes, más **FlowBill Setup** (pago único desde CO$500.000) y promociones (10% pago anual, primer mes gratis en Profesional, 50% Setup primeros 10 clientes)
- **Servicios complementarios** (fichas del Estudio Técnico): FlowBill Support, Consulting, Academy y Dev
- **FAQ** y sección **Contacto**: formulario (`POST /api/contacto` → tabla `contact_requests` en Supabase) + WhatsApp comercial; los botones comerciales ya no apuntan al portafolio personal del desarrollador

## Las dos experiencias

### 1. Agencia (lado interno)
- **Dashboard** con KPIs, ingresos del mes y tareas vencidas
- **Clientes** con estado, NIT, ciudad y notas de relación
- **Proyectos** con presupuesto, progreso y fechas
- **Kanban** con drag & drop de tareas y asignación de equipo
- **Facturación** con cálculo automático de IVA 19% y vista imprimible a PDF
- **Reportes** financieros (ingresos, gastos, rentabilidad por proyecto)
- **Configuración** de empresa y plantilla de factura

### 2. Portal del cliente (lado externo)
- El cliente ve el **avance de sus proyectos** (progreso, tareas, salud del proyecto)
- Ve sus **facturas pendientes**, pagadas y vencidas
- **Aprueba entregables** y deja comentarios desde el navegador

## Credenciales demo

| Acceso | Usuario | Contraseña |
|---|---|---|
| Administración (`/login`) | `admin@flowbill.co` | `demo2026` |
| Portal cliente (`/portal`) | cualquier correo de la lista (p. ej. `agomez@horizonte.com.co`) | `cliente123` |

Los datos son ficticios y se cargan desde `src/lib/seed-data.ts`: el objetivo de la demo es mostrar el recorrido completo agencia → cliente.

## Stack técnico

- **Next.js 14 (App Router)** + React 18 + TypeScript
- **Tailwind CSS** para estilos y **Recharts** para gráficas
- **Supabase**: autenticación de administrador (Supabase Auth), captura de leads (`/api/leads` → tabla `leads`) y solicitudes comerciales (`/api/contacto` → tabla `contact_requests`); incluye esquema SQL con RLS en `supabase/schema.sql`
- **Vitest** para pruebas unitarias, **ESLint** + `tsc --noEmit` para calidad
- Despliegue en **Vercel**

## Arquitectura

```
src/
├── app/                  # Rutas (App Router): landing, login, admin, portal, api
│   ├── api/leads/        # POST público + GET protegido para admins
│   ├── api/contacto/     # POST del formulario comercial de la landing
│   ├── dashboard|clients|projects|kanban|invoices|reports|settings
│   ├── portal/           # Portal del cliente (sesión por cookie demo)
│   └── login/            # Login admin (demo o Supabase Auth)
├── components/           # UI reutilizable (layout, landing, portal, ui)
├── lib/
│   ├── seed-data.ts      # Datos demo (clientes, proyectos, facturas…)
│   ├── portal.ts         # Lógica del portal: salud de proyecto, sesiones, aprobaciones
│   ├── supabase/         # Clientes Supabase (browser y server)
│   └── utils.ts          # Formato COP, IVA 19%, estados, fechas
├── middleware.ts         # Protección de rutas admin y portal
└── types/                # Tipos TypeScript del dominio
```

## Ejecutar en local

```bash
# 1. Instalar dependencias
npm install

# 2. Variables de entorno (opcional en modo demo)
cp .env.local.example .env.local
# Sin variables de Supabase, la app corre en modo demo:
#   login admin → cookie demo, portal → credenciales de la tabla anterior

# 3. Desarrollo
npm run dev          # http://localhost:3000

# 4. Calidad y build
npm run lint         # ESLint (next/core-web-vitals)
npm run typecheck    # tsc --noEmit
npm test             # Vitest (39 pruebas)
npm run build        # Build de producción
```

## Pruebas

La suite (`src/**/*.test.ts`) cubre la lógica de negocio real del sistema:

- **Facturación:** cálculo de subtotal, IVA 19% redondeado y total (`calculateInvoiceTotals`) y coherencia matemática de las 15 facturas demo
- **Datos demo:** integridad referencial entre clientes, proyectos, tareas y facturas
- **Portal:** credenciales demo, salud del proyecto (`calcHealth`) y proyección de datos al cliente
- **Utilidades:** formato COP, detección de vencidos, iniciales, consecutivos de factura

El CI (`.github/workflows/ci.yml`) ejecuta en cada push: **lint → typecheck → pruebas → build**.

## Despliegue

Proyecto configurado para Vercel (zero-config Next.js). Variables de entorno opcionales documentadas en `.env.local.example`:

- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — activan el modo con Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — solo servidor, para `POST /api/leads` y `POST /api/contacto`
- `NEXT_PUBLIC_APP_URL` — dominio para sitemap/robots
- `NEXT_PUBLIC_GA_ID` — Google Analytics (opcional)

## Hoja de ruta (limitaciones conocidas de la demo)

- Clientes, proyectos, Kanban y facturas leen datos demo en memoria (no persisten en BD)
- El PDF de facturas se genera con la impresión del navegador; la generación nativa con jsPDF está planeada
- Las aprobaciones del portal se guardan en `localStorage`
- Multi-tenancy (`org_id`), notificaciones automáticas y facturación electrónica DIAN: planeados

---

Hecho por [Wilson Valencia](https://wvalencia-dev.vercel.app) · Desarrollador Full-Stack
