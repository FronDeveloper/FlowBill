import type { Client, Project, Task, Invoice, Profile, CompanySettings } from '@/types'

export const DEMO_COMPANY: CompanySettings = {
  id: 'company-1',
  name: 'FlowBill Agency SAS',
  nit: '901.234.567-8',
  email: 'hola@flowbill.co',
  phone: '+57 601 234 5678',
  address: 'Cra 13 #93-40 Of. 502',
  city: 'Bogotá D.C.',
  country: 'Colombia',
  website: 'https://flowbill.co',
  invoice_notes: 'Gracias por su confianza. Pagos a 30 días según contrato. Consultas: hola@flowbill.co',
  tax_rate: 19,
  currency: 'COP',
}

export const DEMO_TEAM: Profile[] = [
  { id: 'u1', full_name: 'Carlos Andrés Mora',   email: 'admin@flowbill.co',        role: 'admin',       active: true, initials: 'CA' },
  { id: 'u2', full_name: 'Valentina Torres',      email: 'vale.torres@flowbill.co',  role: 'colaborador', active: true, initials: 'VT' },
  { id: 'u3', full_name: 'Sebastián Ospina',      email: 'sebas.ospina@flowbill.co', role: 'colaborador', active: true, initials: 'SO' },
  { id: 'u4', full_name: 'Daniela Ramírez',       email: 'dani.ramirez@flowbill.co', role: 'colaborador', active: true, initials: 'DR' },
]

export const DEMO_CLIENTS: Client[] = [
  { id: 'c1', name: 'Andrés Felipe Gómez',   company: 'Constructora Horizonte SAS',        email: 'agomez@horizonte.com.co',   phone: '+57 310 234 5678', city: 'Medellín',     nit: '800.123.456-1', status: 'activo',    notes: 'Cliente desde 2022. Prefiere reuniones los martes.' },
  { id: 'c2', name: 'María Claudia Herrera', company: 'Distribuidora NovaMar Ltda',         email: 'mherrera@novamar.co',        phone: '+57 315 876 5432', city: 'Cali',         nit: '890.234.567-2', status: 'activo',    notes: 'Paga puntual. Requiere factura antes del día 25.' },
  { id: 'c3', name: 'Jorge Iván Ríos',       company: 'Tecnosoluciones del Valle SAS',      email: 'jrios@tecnovalle.co',        phone: '+57 300 111 2233', city: 'Cali',         nit: '901.345.678-3', status: 'activo',    notes: 'Nuevo cliente. Potencial proyecto de branding anual.' },
  { id: 'c4', name: 'Sandra Milena Castro',  company: 'Inversiones Andinas SA',             email: 'scastro@invandinas.com',     phone: '+57 321 444 5566', city: 'Bogotá D.C.',  nit: '860.456.789-4', status: 'activo',    notes: 'Gran cuenta. Revisar contrato cada semestre.' },
  { id: 'c5', name: 'Luis Eduardo Vargas',   company: 'Clínica Santa Rosa SAS',             email: 'lvargas@santarosa.med.co',   phone: '+57 316 777 8899', city: 'Barranquilla', nit: '811.567.890-5', status: 'activo',    notes: 'Sector salud. Facturas con régimen simplificado.' },
  { id: 'c6', name: 'Paola Andrea Jiménez',  company: 'Moda Urbana SAS',                    email: 'pjimenez@modaurbana.co',     phone: '+57 318 333 4455', city: 'Bogotá D.C.',  nit: '900.678.901-6', status: 'prospecto', notes: 'En negociación. Propuesta de rediseño enviada.' },
  { id: 'c7', name: 'Ricardo Emilio Peña',   company: 'AgroExport Caribe Ltda',             email: 'rpena@agroexport.co',        phone: '+57 312 555 6677', city: 'Santa Marta',  nit: '802.789.012-7', status: 'activo',    notes: 'Exportadores. Materiales en inglés y español.' },
  { id: 'c8', name: 'Carolina Sofía Reyes',  company: 'Estudio Jurídico Reyes & Asociados', email: 'creyes@reyesasoc.com',       phone: '+57 305 222 3344', city: 'Bogotá D.C.',  nit: '900.890.123-8', status: 'inactivo',  notes: 'Proyecto pausado por reestructuración interna.' },
]

export const DEMO_PROJECTS: Project[] = [
  {
    id: 'p1', client_id: 'c1',
    name: 'Identidad Visual Horizonte',
    status: 'completado', start_date: '2024-11-01', due_date: '2024-12-15', budget: 8500000,
    description: 'Rediseño completo de marca: logo, manual de identidad, papelería corporativa y activos digitales.',
    preview_url: 'https://www.figma.com/proto/demo-horizonte',
  },
  {
    id: 'p2', client_id: 'c1',
    name: 'Sitio Web Corporativo Horizonte',
    status: 'en_progreso', start_date: '2025-01-10', due_date: '2025-03-30', budget: 12000000,
    description: 'Desarrollo de sitio institucional en Next.js con catálogo de proyectos y formulario de contacto.',
    preview_url: 'https://horizonte-preview.vercel.app',
  },
  {
    id: 'p3', client_id: 'c2',
    name: 'Campaña Digital Q1 NovaMar',
    status: 'completado', start_date: '2025-01-05', due_date: '2025-03-31', budget: 6000000,
    description: 'Estrategia de redes sociales, diseño de piezas y pauta en Meta Ads para el primer trimestre.',
    preview_url: 'https://drive.google.com/drive/folders/demo-novamar',
  },
  {
    id: 'p4', client_id: 'c2',
    name: 'Fotografía de Producto NovaMar',
    status: 'en_progreso', start_date: '2025-03-15', due_date: '2025-04-30', budget: 4500000,
    description: 'Sesión fotográfica de 80 productos para catálogo digital y e-commerce.',
  },
  {
    id: 'p5', client_id: 'c3',
    name: 'Branding Tecnovalle',
    status: 'revision', start_date: '2025-02-01', due_date: '2025-04-15', budget: 9800000,
    description: 'Creación de identidad desde cero: naming, logo, paleta de color y guía de estilo.',
    preview_url: 'https://www.figma.com/proto/demo-tecnovalle',
  },
  {
    id: 'p6', client_id: 'c4',
    name: 'Dashboard Financiero Andinas',
    status: 'en_progreso', start_date: '2025-02-15', due_date: '2025-05-31', budget: 22000000,
    description: 'Aplicación web interna para visualización de portafolio de inversiones y reportes automáticos.',
    preview_url: 'https://andinas-dashboard.vercel.app',
  },
  {
    id: 'p7', client_id: 'c4',
    name: 'Presentaciones Corporativas Andinas',
    status: 'completado', start_date: '2024-12-01', due_date: '2024-12-20', budget: 3200000,
    description: 'Pack de 5 plantillas de PowerPoint con el nuevo manual de marca.',
    preview_url: 'https://drive.google.com/drive/folders/demo-andinas-ppt',
  },
  {
    id: 'p8', client_id: 'c5',
    name: 'Portal Pacientes Santa Rosa',
    status: 'en_progreso', start_date: '2025-03-01', due_date: '2025-07-15', budget: 35000000,
    description: 'Plataforma web para citas, resultados de laboratorio y comunicación médico-paciente.',
    preview_url: 'https://santarosa-portal-preview.vercel.app',
  },
  {
    id: 'p9', client_id: 'c6',
    name: 'Propuesta Rebranding Moda Urbana',
    status: 'propuesta', start_date: '2025-04-01', due_date: '2025-04-30', budget: 7500000,
    description: 'Propuesta inicial de rediseño de marca y estrategia digital para nueva línea de producto.',
  },
  {
    id: 'p10', client_id: 'c7',
    name: 'Catálogo Bilingüe AgroExport',
    status: 'completado', start_date: '2024-10-15', due_date: '2024-11-30', budget: 5800000,
    description: 'Catálogo de productos en español e inglés para ferias internacionales.',
    preview_url: 'https://drive.google.com/drive/folders/demo-agroexport-catalogo',
  },
  {
    id: 'p11', client_id: 'c7',
    name: 'Landing Page Exportaciones',
    status: 'revision', start_date: '2025-03-10', due_date: '2025-04-30', budget: 8200000,
    description: 'Microsite en inglés para captar compradores internacionales con formulario y certificaciones.',
    preview_url: 'https://agroexport-landing.vercel.app',
  },
  {
    id: 'p12', client_id: 'c8',
    name: 'Sitio Web Reyes & Asociados',
    status: 'cancelado', start_date: '2024-09-01', due_date: '2024-11-30', budget: 6500000,
    description: 'Diseño y desarrollo de sitio institucional con blog jurídico y área de clientes.',
  },
]

export const DEMO_TASKS: Task[] = [
  // p2 – Sitio Web Horizonte
  { id: 't1',  project_id: 'p2', title: 'Definir arquitectura de información',   status: 'listo',       priority: 'alta',    assigned_to: 'u1', due_date: '2025-01-20', position: 0 },
  { id: 't2',  project_id: 'p2', title: 'Wireframes de páginas principales',      status: 'listo',       priority: 'alta',    assigned_to: 'u2', due_date: '2025-01-30', position: 1,
    preview_url: 'https://www.figma.com/proto/demo-wireframes-horizonte' },
  { id: 't3',  project_id: 'p2', title: 'Diseño UI del home y about',             status: 'listo',       priority: 'alta',    assigned_to: 'u2', due_date: '2025-02-10', position: 2,
    preview_url: 'https://www.figma.com/proto/demo-ui-horizonte' },
  { id: 't4',  project_id: 'p2', title: 'Desarrollo frontend Next.js',            status: 'en_progreso', priority: 'alta',    assigned_to: 'u3', due_date: '2025-03-10', position: 0,
    preview_url: 'https://horizonte-preview.vercel.app' },
  { id: 't5',  project_id: 'p2', title: 'Integración CMS headless',               status: 'en_progreso', priority: 'media',   assigned_to: 'u3', due_date: '2025-03-15', position: 1 },
  { id: 't6',  project_id: 'p2', title: 'SEO y metadatos',                        status: 'por_hacer',   priority: 'media',   assigned_to: 'u1', due_date: '2025-03-20', position: 0 },
  { id: 't7',  project_id: 'p2', title: 'QA y pruebas cross-browser',             status: 'por_hacer',   priority: 'alta',    assigned_to: 'u3', due_date: '2025-03-25', position: 1 },
  { id: 't8',  project_id: 'p2', title: 'Deploy a Vercel + dominio',              status: 'por_hacer',   priority: 'urgente', assigned_to: 'u1', due_date: '2025-03-30', position: 2 },
  { id: 't35', project_id: 'p2', title: 'Entrega y capacitación cliente',         status: 'por_hacer',   priority: 'media',   assigned_to: 'u1', due_date: '2025-04-05', position: 3 },
  // p4 – Fotografía NovaMar
  { id: 't9',  project_id: 'p4', title: 'Brief fotográfico y moodboard',          status: 'listo',       priority: 'alta',    assigned_to: 'u3', due_date: '2025-03-18', position: 0,
    preview_url: 'https://www.figma.com/proto/demo-moodboard-novamar' },
  { id: 't10', project_id: 'p4', title: 'Preparación de productos Lote A',        status: 'listo',       priority: 'media',   assigned_to: 'u4', due_date: '2025-03-22', position: 1 },
  { id: 't11', project_id: 'p4', title: 'Sesión fotográfica Lote A',              status: 'en_progreso', priority: 'alta',    assigned_to: 'u3', due_date: '2025-04-05', position: 0 },
  { id: 't12', project_id: 'p4', title: 'Preparación de productos Lote B',        status: 'por_hacer',   priority: 'media',   assigned_to: 'u4', due_date: '2025-04-10', position: 0 },
  { id: 't13', project_id: 'p4', title: 'Edición y retoque Lote A',               status: 'por_hacer',   priority: 'alta',    assigned_to: 'u3', due_date: '2025-04-20', position: 1 },
  // p5 – Branding Tecnovalle
  { id: 't14', project_id: 'p5', title: 'Research de mercado y competidores',     status: 'listo',       priority: 'alta',    assigned_to: 'u2', due_date: '2025-02-10', position: 0 },
  { id: 't15', project_id: 'p5', title: 'Propuesta de naming (3 opciones)',        status: 'listo',       priority: 'alta',    assigned_to: 'u2', due_date: '2025-02-20', position: 1,
    preview_url: 'https://www.figma.com/proto/demo-naming-tecnovalle' },
  { id: 't16', project_id: 'p5', title: 'Diseño de logo (3 conceptos)',            status: 'listo',       priority: 'urgente', assigned_to: 'u2', due_date: '2025-03-05', position: 2,
    preview_url: 'https://www.figma.com/proto/demo-logo-tecnovalle' },
  { id: 't17', project_id: 'p5', title: 'Revisión del cliente — ronda 1',          status: 'revision',    priority: 'alta',    assigned_to: 'u2', due_date: '2025-04-10', position: 0,
    preview_url: 'https://www.figma.com/proto/demo-revision-tecnovalle' },
  { id: 't18', project_id: 'p5', title: 'Manual de identidad completo',            status: 'por_hacer',   priority: 'alta',    assigned_to: 'u2', due_date: '2025-04-20', position: 0 },
  // p6 – Dashboard Andinas
  { id: 't19', project_id: 'p6', title: 'Levantamiento de requerimientos',         status: 'listo',       priority: 'alta',    assigned_to: 'u1', due_date: '2025-02-20', position: 0 },
  { id: 't20', project_id: 'p6', title: 'Diseño de base de datos',                 status: 'listo',       priority: 'alta',    assigned_to: 'u1', due_date: '2025-02-28', position: 1 },
  { id: 't21', project_id: 'p6', title: 'Prototipo de dashboard principal',        status: 'listo',       priority: 'media',   assigned_to: 'u4', due_date: '2025-03-10', position: 2,
    preview_url: 'https://www.figma.com/proto/demo-dashboard-andinas' },
  { id: 't22', project_id: 'p6', title: 'Backend API con Supabase',                status: 'en_progreso', priority: 'urgente', assigned_to: 'u1', due_date: '2025-04-15', position: 0,
    preview_url: 'https://andinas-dashboard.vercel.app/api' },
  { id: 't23', project_id: 'p6', title: 'Frontend React con Recharts',             status: 'en_progreso', priority: 'alta',    assigned_to: 'u4', due_date: '2025-04-30', position: 1,
    preview_url: 'https://andinas-dashboard.vercel.app' },
  { id: 't24', project_id: 'p6', title: 'Módulo de alertas y notificaciones',      status: 'por_hacer',   priority: 'alta',    assigned_to: 'u1', due_date: '2025-05-15', position: 0 },
  // p8 – Portal Santa Rosa
  { id: 't25', project_id: 'p8', title: 'Análisis y arquitectura del sistema',     status: 'listo',       priority: 'alta',    assigned_to: 'u1', due_date: '2025-03-15', position: 0 },
  { id: 't26', project_id: 'p8', title: 'Diseño UX portal pacientes',              status: 'listo',       priority: 'alta',    assigned_to: 'u2', due_date: '2025-03-28', position: 1,
    preview_url: 'https://www.figma.com/proto/demo-ux-santarosa' },
  { id: 't27', project_id: 'p8', title: 'Módulo de autenticación y perfiles',      status: 'en_progreso', priority: 'urgente', assigned_to: 'u1', due_date: '2025-04-20', position: 0,
    preview_url: 'https://santarosa-portal-preview.vercel.app/login' },
  { id: 't28', project_id: 'p8', title: 'Módulo de citas médicas',                 status: 'en_progreso', priority: 'alta',    assigned_to: 'u2', due_date: '2025-05-15', position: 1,
    preview_url: 'https://santarosa-portal-preview.vercel.app/appointments' },
  { id: 't29', project_id: 'p8', title: 'Módulo resultados de laboratorio',        status: 'por_hacer',   priority: 'alta',    assigned_to: 'u1', due_date: '2025-06-15', position: 0 },
  { id: 't30', project_id: 'p8', title: 'Integración HIS del hospital',            status: 'por_hacer',   priority: 'urgente', assigned_to: 'u1', due_date: '2025-06-30', position: 1 },
  // p11 – Landing AgroExport
  { id: 't31', project_id: 'p11', title: 'Copywriting en inglés',                 status: 'listo',       priority: 'alta',    assigned_to: 'u3', due_date: '2025-03-20', position: 0 },
  { id: 't32', project_id: 'p11', title: 'Diseño visual landing page',             status: 'listo',       priority: 'alta',    assigned_to: 'u2', due_date: '2025-03-28', position: 1,
    preview_url: 'https://www.figma.com/proto/demo-landing-agroexport' },
  { id: 't33', project_id: 'p11', title: 'Desarrollo HTML/CSS/JS',                status: 'revision',    priority: 'media',   assigned_to: 'u3', due_date: '2025-04-15', position: 0,
    preview_url: 'https://agroexport-landing.vercel.app' },
  { id: 't34', project_id: 'p11', title: 'Integración formulario y CRM',          status: 'por_hacer',   priority: 'media',   assigned_to: 'u3', due_date: '2025-04-25', position: 0 },
]

export const DEMO_INVOICES: Invoice[] = [
  { id: 'f1',  invoice_number: 'FAC-2024-001', project_id: 'p1',  client_id: 'c1', status: 'pagada',  issue_date: '2024-11-05', due_date: '2024-12-05', subtotal: 4250000,  tax_rate: 19, tax_amount: 807500,  total: 5057500,  notes: 'Primer pago 50% — Identidad Visual Horizonte' },
  { id: 'f2',  invoice_number: 'FAC-2024-002', project_id: 'p1',  client_id: 'c1', status: 'pagada',  issue_date: '2024-12-16', due_date: '2025-01-16', subtotal: 4250000,  tax_rate: 19, tax_amount: 807500,  total: 5057500,  notes: 'Saldo final 50% — Identidad Visual Horizonte' },
  { id: 'f3',  invoice_number: 'FAC-2025-001', project_id: 'p3',  client_id: 'c2', status: 'pagada',  issue_date: '2025-01-06', due_date: '2025-02-06', subtotal: 3000000,  tax_rate: 19, tax_amount: 570000,  total: 3570000,  notes: 'Anticipo 50% — Campaña Digital Q1' },
  { id: 'f4',  invoice_number: 'FAC-2025-002', project_id: 'p3',  client_id: 'c2', status: 'pagada',  issue_date: '2025-04-01', due_date: '2025-04-30', subtotal: 3000000,  tax_rate: 19, tax_amount: 570000,  total: 3570000,  notes: 'Saldo final — Campaña Digital Q1' },
  { id: 'f5',  invoice_number: 'FAC-2024-003', project_id: 'p7',  client_id: 'c4', status: 'pagada',  issue_date: '2024-12-21', due_date: '2025-01-21', subtotal: 3200000,  tax_rate: 19, tax_amount: 608000,  total: 3808000,  notes: 'Pago único — Plantillas corporativas' },
  { id: 'f6',  invoice_number: 'FAC-2024-004', project_id: 'p10', client_id: 'c7', status: 'pagada',  issue_date: '2024-12-01', due_date: '2024-12-31', subtotal: 5800000,  tax_rate: 19, tax_amount: 1102000, total: 6902000,  notes: 'Pago único — Catálogo Bilingüe' },
  { id: 'f7',  invoice_number: 'FAC-2025-003', project_id: 'p2',  client_id: 'c1', status: 'pagada',  issue_date: '2025-01-12', due_date: '2025-02-12', subtotal: 4000000,  tax_rate: 19, tax_amount: 760000,  total: 4760000,  notes: 'Anticipo 33% — Sitio Web Corporativo' },
  { id: 'f8',  invoice_number: 'FAC-2025-004', project_id: 'p2',  client_id: 'c1', status: 'enviada', issue_date: '2025-03-01', due_date: '2025-04-01', subtotal: 4000000,  tax_rate: 19, tax_amount: 760000,  total: 4760000,  notes: 'Segundo pago 33% — Sitio Web' },
  { id: 'f9',  invoice_number: 'FAC-2025-005', project_id: 'p6',  client_id: 'c4', status: 'pagada',  issue_date: '2025-02-17', due_date: '2025-03-17', subtotal: 7333333,  tax_rate: 19, tax_amount: 1393333, total: 8726666,  notes: 'Anticipo 33% — Dashboard Financiero' },
  { id: 'f10', invoice_number: 'FAC-2025-006', project_id: 'p6',  client_id: 'c4', status: 'enviada', issue_date: '2025-04-01', due_date: '2025-05-01', subtotal: 7333333,  tax_rate: 19, tax_amount: 1393333, total: 8726666,  notes: 'Segundo pago 33% — Dashboard' },
  { id: 'f11', invoice_number: 'FAC-2025-007', project_id: 'p4',  client_id: 'c2', status: 'enviada', issue_date: '2025-03-16', due_date: '2025-04-16', subtotal: 2250000,  tax_rate: 19, tax_amount: 427500,  total: 2677500,  notes: 'Anticipo 50% — Fotografía de Producto' },
  { id: 'f12', invoice_number: 'FAC-2025-008', project_id: 'p8',  client_id: 'c5', status: 'pagada',  issue_date: '2025-03-03', due_date: '2025-04-03', subtotal: 11666666, tax_rate: 19, tax_amount: 2216667, total: 13883333, notes: 'Anticipo 33% — Portal Pacientes' },
  { id: 'f13', invoice_number: 'FAC-2024-005', project_id: 'p5',  client_id: 'c3', status: 'vencida', issue_date: '2025-02-03', due_date: '2025-03-03', subtotal: 4900000,  tax_rate: 19, tax_amount: 931000,  total: 5831000,  notes: 'Anticipo 50% — Branding Tecnovalle' },
  { id: 'f14', invoice_number: 'FAC-2025-009', project_id: 'p11', client_id: 'c7', status: 'vencida', issue_date: '2025-03-12', due_date: '2025-04-12', subtotal: 4100000,  tax_rate: 19, tax_amount: 779000,  total: 4879000,  notes: 'Anticipo 50% — Landing Page' },
  { id: 'f15', invoice_number: 'FAC-2025-010', project_id: 'p8',  client_id: 'c5', status: 'borrador',issue_date: '2025-04-15', due_date: '2025-05-15', subtotal: 11666666, tax_rate: 19, tax_amount: 2216667, total: 13883333, notes: 'Segundo pago 33% — Portal Pacientes (pendiente revisión)' },
]

export const MONTHLY_REVENUE = [
  { month: 'Nov 24', pagado: 11959500, pendiente: 0 },
  { month: 'Dic 24', pagado: 16710000, pendiente: 0 },
  { month: 'Ene 25', pagado: 8330000,  pendiente: 0 },
  { month: 'Feb 25', pagado: 8726666,  pendiente: 5831000 },
  { month: 'Mar 25', pagado: 13883333, pendiente: 7437500 },
  { month: 'Abr 25', pagado: 3570000,  pendiente: 13485666 },
]

export const DEMO_ACTIVITY = [
  { id: 1, user: 'u1', action: 'Marcó FAC-2025-008 como Pagada',                 time: 'Hace 2 horas', type: 'invoice' },
  { id: 2, user: 'u2', action: 'Movió "Diseño UX portal pacientes" a Listo',      time: 'Hace 3 horas', type: 'task' },
  { id: 3, user: 'u3', action: 'Movió "Desarrollo HTML/CSS/JS" a En Revisión',    time: 'Hace 5 horas', type: 'task' },
  { id: 4, user: 'u4', action: 'Actualizó estimado en Dashboard Andinas',          time: 'Hace 6 horas', type: 'project' },
  { id: 5, user: 'u2', action: 'Agregó Moda Urbana SAS como prospecto',           time: 'Ayer',         type: 'client' },
  { id: 6, user: 'u1', action: 'FAC-2024-005 cambió a Vencida',                   time: 'Ayer',         type: 'invoice' },
  { id: 7, user: 'u3', action: 'Creó tarea "Integración formulario y CRM"',       time: 'Hace 2 días',  type: 'task' },
]