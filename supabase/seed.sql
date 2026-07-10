-- ============================================================
-- FLOWBILL - Seed de datos ficticios (Colombia)
-- Ejecutar DESPUÉS del schema
-- ============================================================

-- ============================================================
-- Company settings
-- ============================================================
INSERT INTO company_settings (name, nit, email, phone, address, city, website, invoice_notes, tax_rate)
VALUES (
  'FlowBill Agency SAS',
  '901.234.567-8',
  'hola@flowbill.co',
  '+57 601 234 5678',
  'Cra 13 #93-40 Of. 502',
  'Bogotá D.C.',
  'https://flowbill.co',
  'Gracias por su confianza. Pagos a 30 días según contrato. Para consultas: hola@flowbill.co',
  19.00
);

-- ============================================================
-- Profiles (demo — en producción vienen de auth.users)
-- NOTA: Insertar los users en auth primero, luego estos profiles
-- ============================================================
-- Para el seed demo usamos UUIDs fijos
INSERT INTO profiles (id, full_name, email, role, active) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Carlos Andrés Mora',   'admin@flowbill.co',         'admin',       TRUE),
  ('22222222-2222-2222-2222-222222222222', 'Valentina Torres',     'vale.torres@flowbill.co',   'colaborador', TRUE),
  ('33333333-3333-3333-3333-333333333333', 'Sebastián Ospina',     'sebas.ospina@flowbill.co',  'colaborador', TRUE),
  ('44444444-4444-4444-4444-444444444444', 'Daniela Ramírez',      'dani.ramirez@flowbill.co',  'colaborador', TRUE);

-- ============================================================
-- Clients — 8 empresas colombianas ficticias
-- ============================================================
INSERT INTO clients (id, name, company, email, phone, city, nit, status, notes) VALUES
  ('c1000001-0000-0000-0000-000000000001',
   'Andrés Felipe Gómez',    'Constructora Horizonte SAS',
   'agomez@horizonte.com.co',  '+57 310 234 5678', 'Medellín',     '800.123.456-1', 'activo',
   'Cliente desde 2022. Prefiere reuniones los martes.'),

  ('c1000001-0000-0000-0000-000000000002',
   'María Claudia Herrera',  'Distribuidora NovaMar Ltda',
   'mherrera@novamar.co',      '+57 315 876 5432', 'Cali',         '890.234.567-2', 'activo',
   'Paga puntual. Requiere factura antes del día 25.'),

  ('c1000001-0000-0000-0000-000000000003',
   'Jorge Iván Ríos',        'Tecnosoluciones del Valle SAS',
   'jrios@tecnovalle.co',      '+57 300 111 2233', 'Cali',         '901.345.678-3', 'activo',
   'Nuevo cliente. Potencial proyecto de branding anual.'),

  ('c1000001-0000-0000-0000-000000000004',
   'Sandra Milena Castro',   'Inversiones Andinas SA',
   'scastro@invandinas.com',   '+57 321 444 5566', 'Bogotá D.C.',  '860.456.789-4', 'activo',
   'Gran cuenta. Revisar contrato cada semestre.'),

  ('c1000001-0000-0000-0000-000000000005',
   'Luis Eduardo Vargas',    'Clínica Santa Rosa SAS',
   'lvargas@santarosa.med.co', '+57 316 777 8899', 'Barranquilla', '811.567.890-5', 'activo',
   'Sector salud. Facturas con régimen simplificado.'),

  ('c1000001-0000-0000-0000-000000000006',
   'Paola Andrea Jiménez',   'Moda Urbana SAS',
   'pjimenez@modaurbana.co',   '+57 318 333 4455', 'Bogotá D.C.',  '900.678.901-6', 'prospecto',
   'En negociación. Propuesta de rediseño de marca enviada.'),

  ('c1000001-0000-0000-0000-000000000007',
   'Ricardo Emilio Peña',    'AgroExport Caribe Ltda',
   'rpena@agroexport.co',      '+57 312 555 6677', 'Santa Marta',  '802.789.012-7', 'activo',
   'Exportadores. Necesitan materiales en inglés y español.'),

  ('c1000001-0000-0000-0000-000000000008',
   'Carolina Sofía Reyes',   'Estudio Jurídico Reyes & Asociados',
   'creyes@reyesasoc.com',     '+57 305 222 3344', 'Bogotá D.C.',  '900.890.123-8', 'inactivo',
   'Proyecto pausado por reestructuración interna del cliente.');

-- ============================================================
-- Projects — 12 proyectos en distintos estados
-- ============================================================
INSERT INTO projects (id, client_id, name, description, status, start_date, due_date, budget, created_by) VALUES

  -- Constructora Horizonte
  ('p0000001-0000-0000-0000-000000000001',
   'c1000001-0000-0000-0000-000000000001',
   'Identidad Visual Horizonte',
   'Rediseño completo de marca: logo, manual de identidad, papelería corporativa y activos digitales.',
   'completado', '2024-11-01', '2024-12-15', 8500000, '11111111-1111-1111-1111-111111111111'),

  ('p0000001-0000-0000-0000-000000000002',
   'c1000001-0000-0000-0000-000000000001',
   'Sitio Web Corporativo Horizonte',
   'Desarrollo de sitio web institucional en Next.js con catálogo de proyectos y formulario de contacto.',
   'en_progreso', '2025-01-10', '2025-03-30', 12000000, '11111111-1111-1111-1111-111111111111'),

  -- Distribuidora NovaMar
  ('p0000001-0000-0000-0000-000000000003',
   'c1000001-0000-0000-0000-000000000002',
   'Campaña Digital Q1 NovaMar',
   'Estrategia de redes sociales, diseño de piezas y pauta en Meta Ads para el primer trimestre.',
   'completado', '2025-01-05', '2025-03-31', 6000000, '22222222-2222-2222-2222-222222222222'),

  ('p0000001-0000-0000-0000-000000000004',
   'c1000001-0000-0000-0000-000000000002',
   'Fotografía de Producto NovaMar',
   'Sesión fotográfica de 80 productos para catálogo digital y e-commerce.',
   'en_progreso', '2025-03-15', '2025-04-30', 4500000, '33333333-3333-3333-3333-333333333333'),

  -- Tecnosoluciones
  ('p0000001-0000-0000-0000-000000000005',
   'c1000001-0000-0000-0000-000000000003',
   'Branding Tecnovalle',
   'Creación de identidad desde cero: naming, logo, paleta de color y guía de estilo.',
   'revision', '2025-02-01', '2025-04-15', 9800000, '22222222-2222-2222-2222-222222222222'),

  -- Inversiones Andinas
  ('p0000001-0000-0000-0000-000000000006',
   'c1000001-0000-0000-0000-000000000004',
   'Dashboard Financiero Andinas',
   'Aplicación web interna para visualización de portafolio de inversiones y reportes automáticos.',
   'en_progreso', '2025-02-15', '2025-05-31', 22000000, '11111111-1111-1111-1111-111111111111'),

  ('p0000001-0000-0000-0000-000000000007',
   'c1000001-0000-0000-0000-000000000004',
   'Presentaciones Corporativas Andinas',
   'Pack de 5 plantillas de PowerPoint/Keynote con el nuevo manual de marca.',
   'completado', '2024-12-01', '2024-12-20', 3200000, '44444444-4444-4444-4444-444444444444'),

  -- Clínica Santa Rosa
  ('p0000001-0000-0000-0000-000000000008',
   'c1000001-0000-0000-0000-000000000005',
   'Portal Pacientes Santa Rosa',
   'Plataforma web para citas, resultados de laboratorio y comunicación médico-paciente.',
   'en_progreso', '2025-03-01', '2025-07-15', 35000000, '11111111-1111-1111-1111-111111111111'),

  -- Moda Urbana (prospecto)
  ('p0000001-0000-0000-0000-000000000009',
   'c1000001-0000-0000-0000-000000000006',
   'Propuesta Rebranding Moda Urbana',
   'Propuesta inicial de rediseño de marca y estrategia digital para nueva línea de producto.',
   'propuesta', '2025-04-01', '2025-04-30', 7500000, '11111111-1111-1111-1111-111111111111'),

  -- AgroExport Caribe
  ('p0000001-0000-0000-0000-000000000010',
   'c1000001-0000-0000-0000-000000000007',
   'Catálogo Bilingüe AgroExport',
   'Catálogo de productos en español e inglés para ferias internacionales. Print y digital.',
   'completado', '2024-10-15', '2024-11-30', 5800000, '44444444-4444-4444-4444-444444444444'),

  ('p0000001-0000-0000-0000-000000000011',
   'c1000001-0000-0000-0000-000000000007',
   'Landing Page Exportaciones',
   'Microsite en inglés para captar compradores internacionales con formulario de contacto y certificaciones.',
   'revision', '2025-03-10', '2025-04-30', 8200000, '33333333-3333-3333-3333-333333333333'),

  -- Estudio Jurídico (inactivo)
  ('p0000001-0000-0000-0000-000000000012',
   'c1000001-0000-0000-0000-000000000008',
   'Sitio Web Reyes & Asociados',
   'Diseño y desarrollo de sitio institucional con blog jurídico y área de clientes.',
   'cancelado', '2024-09-01', '2024-11-30', 6500000, '22222222-2222-2222-2222-222222222222');

-- ============================================================
-- Project members
-- ============================================================
INSERT INTO project_members (project_id, profile_id) VALUES
  ('p0000001-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111'),
  ('p0000001-0000-0000-0000-000000000002', '33333333-3333-3333-3333-333333333333'),
  ('p0000001-0000-0000-0000-000000000004', '33333333-3333-3333-3333-333333333333'),
  ('p0000001-0000-0000-0000-000000000005', '22222222-2222-2222-2222-222222222222'),
  ('p0000001-0000-0000-0000-000000000006', '11111111-1111-1111-1111-111111111111'),
  ('p0000001-0000-0000-0000-000000000006', '44444444-4444-4444-4444-444444444444'),
  ('p0000001-0000-0000-0000-000000000008', '11111111-1111-1111-1111-111111111111'),
  ('p0000001-0000-0000-0000-000000000008', '22222222-2222-2222-2222-222222222222'),
  ('p0000001-0000-0000-0000-000000000011', '33333333-3333-3333-3333-333333333333');

-- ============================================================
-- Tasks — 35 tareas distribuidas
-- ============================================================
-- Sitio Web Horizonte (en_progreso) - p2
INSERT INTO tasks (project_id, title, description, status, priority, assigned_to, due_date, position) VALUES
  ('p0000001-0000-0000-0000-000000000002', 'Definir arquitectura de información',     'Mapa de sitio y jerarquía de páginas', 'listo',       'alta',    '11111111-1111-1111-1111-111111111111', '2025-01-20', 0),
  ('p0000001-0000-0000-0000-000000000002', 'Wireframes de páginas principales',       '10 pantallas en Figma',                'listo',       'alta',    '22222222-2222-2222-2222-222222222222', '2025-01-30', 1),
  ('p0000001-0000-0000-0000-000000000002', 'Diseño UI del home y about',              'Alta fidelidad con assets finales',    'listo',       'alta',    '22222222-2222-2222-2222-222222222222', '2025-02-10', 2),
  ('p0000001-0000-0000-0000-000000000002', 'Desarrollo frontend Next.js',             'Implementar diseño en código',         'en_progreso', 'alta',    '33333333-3333-3333-3333-333333333333', '2025-03-10', 0),
  ('p0000001-0000-0000-0000-000000000002', 'Integración CMS headless',               'Conectar Contentful para el blog',     'en_progreso', 'media',   '33333333-3333-3333-3333-333333333333', '2025-03-15', 1),
  ('p0000001-0000-0000-0000-000000000002', 'SEO y metadatos',                         'Open Graph, sitemap, robots.txt',      'por_hacer',   'media',   '11111111-1111-1111-1111-111111111111', '2025-03-20', 0),
  ('p0000001-0000-0000-0000-000000000002', 'QA y pruebas cross-browser',              'Chrome, Safari, Firefox, móvil',       'por_hacer',   'alta',    '33333333-3333-3333-3333-333333333333', '2025-03-25', 1),
  ('p0000001-0000-0000-0000-000000000002', 'Deploy a Vercel + dominio',               'Configurar DNS y SSL',                 'por_hacer',   'urgente', '11111111-1111-1111-1111-111111111111', '2025-03-30', 2),

-- Fotografía NovaMar (en_progreso) - p4
  ('p0000001-0000-0000-0000-000000000004', 'Brief fotográfico y moodboard',           'Definir estilo visual con el cliente', 'listo',       'alta',    '33333333-3333-3333-3333-333333333333', '2025-03-18', 0),
  ('p0000001-0000-0000-0000-000000000004', 'Preparación de productos Lote A (40 u.)', 'Clasificar y limpiar productos',       'listo',       'media',   '44444444-4444-4444-4444-444444444444', '2025-03-22', 1),
  ('p0000001-0000-0000-0000-000000000004', 'Sesión fotográfica Lote A',               'Fotografía de fondo blanco y lifestyle','en_progreso', 'alta',    '33333333-3333-3333-3333-333333333333', '2025-04-05', 0),
  ('p0000001-0000-0000-0000-000000000004', 'Preparación de productos Lote B (40 u.)', 'Segundo lote pendiente',               'por_hacer',   'media',   '44444444-4444-4444-4444-444444444444', '2025-04-10', 0),
  ('p0000001-0000-0000-0000-000000000004', 'Edición y retoque Lote A',                '40 imágenes en PNG transparente',      'por_hacer',   'alta',    '33333333-3333-3333-3333-333333333333', '2025-04-20', 1),
  ('p0000001-0000-0000-0000-000000000004', 'Entrega de archivos finales',              'Drive con naming convention acordado', 'por_hacer',   'media',   '33333333-3333-3333-3333-333333333333', '2025-04-28', 2),

-- Branding Tecnovalle (revision) - p5
  ('p0000001-0000-0000-0000-000000000005', 'Research de mercado y competidores',      'Benchmark de 10 empresas del sector',  'listo',       'alta',    '22222222-2222-2222-2222-222222222222', '2025-02-10', 0),
  ('p0000001-0000-0000-0000-000000000005', 'Propuesta de naming (3 opciones)',         'Brief y presentación al cliente',      'listo',       'alta',    '22222222-2222-2222-2222-222222222222', '2025-02-20', 1),
  ('p0000001-0000-0000-0000-000000000005', 'Diseño de logo (3 conceptos)',             'Versiones en colores y B/N',           'listo',       'urgente', '22222222-2222-2222-2222-222222222222', '2025-03-05', 2),
  ('p0000001-0000-0000-0000-000000000005', 'Revisión del cliente — ronda 1',           'Consolidar feedback y ajustes',        'revision',    'alta',    '22222222-2222-2222-2222-222222222222', '2025-04-10', 0),
  ('p0000001-0000-0000-0000-000000000005', 'Manual de identidad',                     'PDF 40 páginas con normas de uso',     'por_hacer',   'alta',    '22222222-2222-2222-2222-222222222222', '2025-04-20', 0),

-- Dashboard Andinas (en_progreso) - p6
  ('p0000001-0000-0000-0000-000000000006', 'Levantamiento de requerimientos',         'Reuniones con equipo financiero',      'listo',       'alta',    '11111111-1111-1111-1111-111111111111', '2025-02-20', 0),
  ('p0000001-0000-0000-0000-000000000006', 'Diseño de base de datos',                 'Modelo entidad-relación en dbdiagram',  'listo',       'alta',    '11111111-1111-1111-1111-111111111111', '2025-02-28', 1),
  ('p0000001-0000-0000-0000-000000000006', 'Prototipo de dashboard principal',        'Figma interactivo con datos ficticios','listo',       'media',   '44444444-4444-4444-4444-444444444444', '2025-03-10', 2),
  ('p0000001-0000-0000-0000-000000000006', 'Backend API con Supabase',                'Endpoints de portafolio e inversiones', 'en_progreso', 'urgente', '11111111-1111-1111-1111-111111111111', '2025-04-15', 0),
  ('p0000001-0000-0000-0000-000000000006', 'Frontend React con Recharts',             'Gráficas de rendimiento y volatilidad','en_progreso', 'alta',    '44444444-4444-4444-4444-444444444444', '2025-04-30', 1),
  ('p0000001-0000-0000-0000-000000000006', 'Módulo de alertas y notificaciones',      'Email alert cuando posición baja >5%', 'por_hacer',   'alta',    '11111111-1111-1111-1111-111111111111', '2025-05-15', 0),
  ('p0000001-0000-0000-0000-000000000006', 'Testing y UAT con cliente',               'Pruebas de aceptación de usuario',     'por_hacer',   'media',   '44444444-4444-4444-4444-444444444444', '2025-05-25', 1),

-- Portal Pacientes Santa Rosa (en_progreso) - p8
  ('p0000001-0000-0000-0000-000000000008', 'Análisis y arquitectura de sistema',      'Diagramas de flujo y casos de uso',    'listo',       'alta',    '11111111-1111-1111-1111-111111111111', '2025-03-15', 0),
  ('p0000001-0000-0000-0000-000000000008', 'Diseño UX portal pacientes',              'Wireframes y user flows',              'listo',       'alta',    '22222222-2222-2222-2222-222222222222', '2025-03-28', 1),
  ('p0000001-0000-0000-0000-000000000008', 'Módulo de autenticación y perfiles',      'Registro, login, 2FA',                 'en_progreso', 'urgente', '11111111-1111-1111-1111-111111111111', '2025-04-20', 0),
  ('p0000001-0000-0000-0000-000000000008', 'Módulo de citas médicas',                 'Calendario con disponibilidad real',   'en_progreso', 'alta',    '22222222-2222-2222-2222-222222222222', '2025-05-15', 1),
  ('p0000001-0000-0000-0000-000000000008', 'Módulo de resultados de laboratorio',     'PDF seguro con firma digital',         'por_hacer',   'alta',    '11111111-1111-1111-1111-111111111111', '2025-06-15', 0),
  ('p0000001-0000-0000-0000-000000000008', 'Integración HIS del hospital',            'API del sistema legado HL7 FHIR',      'por_hacer',   'urgente', '11111111-1111-1111-1111-111111111111', '2025-06-30', 1),

-- Landing AgroExport (revision) - p11
  ('p0000001-0000-0000-0000-000000000011', 'Copywriting en inglés',                  'Textos SEO para buyer internacional',  'listo',       'alta',    '33333333-3333-3333-3333-333333333333', '2025-03-20', 0),
  ('p0000001-0000-0000-0000-000000000011', 'Diseño visual landing page',             'Diseño web completo en Figma',         'listo',       'alta',    '22222222-2222-2222-2222-222222222222', '2025-03-28', 1),
  ('p0000001-0000-0000-0000-000000000011', 'Desarrollo HTML/CSS/JS',                 'Página estática optimizada',           'revision',    'media',   '33333333-3333-3333-3333-333333333333', '2025-04-15', 0),
  ('p0000001-0000-0000-0000-000000000011', 'Integración formulario y CRM',           'HubSpot form + pipeline de ventas',    'por_hacer',   'media',   '33333333-3333-3333-3333-333333333333', '2025-04-25', 0);

-- ============================================================
-- Invoices — 15 facturas en distintos estados
-- Montos en COP
-- ============================================================
INSERT INTO invoices (id, invoice_number, project_id, client_id, status, issue_date, due_date, subtotal, tax_rate, tax_amount, total, notes, paid_at, created_by) VALUES

-- Identidad Horizonte (completado) - PAGADAS
('i0000001-0000-0000-0000-000000000001', 'FAC-2024-001',
  'p0000001-0000-0000-0000-000000000001', 'c1000001-0000-0000-0000-000000000001',
  'pagada', '2024-11-05', '2024-12-05', 4250000, 19, 807500, 5057500,
  'Primer pago 50% — Identidad Visual Horizonte', '2024-11-28', '11111111-1111-1111-1111-111111111111'),

('i0000001-0000-0000-0000-000000000002', 'FAC-2024-002',
  'p0000001-0000-0000-0000-000000000001', 'c1000001-0000-0000-0000-000000000001',
  'pagada', '2024-12-16', '2025-01-16', 4250000, 19, 807500, 5057500,
  'Saldo final 50% — Identidad Visual Horizonte', '2025-01-10', '11111111-1111-1111-1111-111111111111'),

-- Campaña NovaMar (completado) - PAGADAS
('i0000001-0000-0000-0000-000000000003', 'FAC-2025-001',
  'p0000001-0000-0000-0000-000000000003', 'c1000001-0000-0000-0000-000000000002',
  'pagada', '2025-01-06', '2025-02-06', 3000000, 19, 570000, 3570000,
  'Anticipo 50% — Campaña Digital Q1', '2025-01-15', '22222222-2222-2222-2222-222222222222'),

('i0000001-0000-0000-0000-000000000004', 'FAC-2025-002',
  'p0000001-0000-0000-0000-000000000003', 'c1000001-0000-0000-0000-000000000002',
  'pagada', '2025-04-01', '2025-04-30', 3000000, 19, 570000, 3570000,
  'Saldo final — Campaña Digital Q1', '2025-04-22', '22222222-2222-2222-2222-222222222222'),

-- Presentaciones Andinas (completado) - PAGADA
('i0000001-0000-0000-0000-000000000005', 'FAC-2024-003',
  'p0000001-0000-0000-0000-000000000007', 'c1000001-0000-0000-0000-000000000004',
  'pagada', '2024-12-21', '2025-01-21', 3200000, 19, 608000, 3808000,
  'Pago único — Plantillas corporativas', '2025-01-08', '44444444-4444-4444-4444-444444444444'),

-- Catálogo AgroExport (completado) - PAGADA
('i0000001-0000-0000-0000-000000000006', 'FAC-2024-004',
  'p0000001-0000-0000-0000-000000000010', 'c1000001-0000-0000-0000-000000000007',
  'pagada', '2024-12-01', '2024-12-31', 5800000, 19, 1102000, 6902000,
  'Pago único — Catálogo Bilingüe', '2024-12-20', '44444444-4444-4444-4444-444444444444'),

-- Sitio Web Horizonte (en_progreso) - ENVIADAS/PENDIENTES
('i0000001-0000-0000-0000-000000000007', 'FAC-2025-003',
  'p0000001-0000-0000-0000-000000000002', 'c1000001-0000-0000-0000-000000000001',
  'pagada', '2025-01-12', '2025-02-12', 4000000, 19, 760000, 4760000,
  'Anticipo 33% — Sitio Web Corporativo', '2025-02-05', '11111111-1111-1111-1111-111111111111'),

('i0000001-0000-0000-0000-000000000008', 'FAC-2025-004',
  'p0000001-0000-0000-0000-000000000002', 'c1000001-0000-0000-0000-000000000001',
  'enviada', '2025-03-01', '2025-04-01', 4000000, 19, 760000, 4760000,
  'Segundo pago 33% — Desarrollo Sitio Web', NULL, '11111111-1111-1111-1111-111111111111'),

-- Dashboard Andinas (en_progreso)
('i0000001-0000-0000-0000-000000000009', 'FAC-2025-005',
  'p0000001-0000-0000-0000-000000000006', 'c1000001-0000-0000-0000-000000000004',
  'pagada', '2025-02-17', '2025-03-17', 7333333, 19, 1393333, 8726666,
  'Anticipo 33% — Dashboard Financiero', '2025-03-10', '11111111-1111-1111-1111-111111111111'),

('i0000001-0000-0000-0000-000000000010', 'FAC-2025-006',
  'p0000001-0000-0000-0000-000000000006', 'c1000001-0000-0000-0000-000000000004',
  'enviada', '2025-04-01', '2025-05-01', 7333333, 19, 1393333, 8726666,
  'Segundo pago 33% — Dashboard Financiero', NULL, '11111111-1111-1111-1111-111111111111'),

-- Fotografía NovaMar (en_progreso)
('i0000001-0000-0000-0000-000000000011', 'FAC-2025-007',
  'p0000001-0000-0000-0000-000000000004', 'c1000001-0000-0000-0000-000000000002',
  'enviada', '2025-03-16', '2025-04-16', 2250000, 19, 427500, 2677500,
  'Anticipo 50% — Fotografía de Producto', NULL, '33333333-3333-3333-3333-333333333333'),

-- Portal Santa Rosa (en_progreso)
('i0000001-0000-0000-0000-000000000012', 'FAC-2025-008',
  'p0000001-0000-0000-0000-000000000008', 'c1000001-0000-0000-0000-000000000005',
  'pagada', '2025-03-03', '2025-04-03', 11666666, 19, 2216666, 13883332,
  'Anticipo 33% — Portal Pacientes', '2025-03-25', '11111111-1111-1111-1111-111111111111'),

-- VENCIDAS
('i0000001-0000-0000-0000-000000000013', 'FAC-2024-005',
  'p0000001-0000-0000-0000-000000000005', 'c1000001-0000-0000-0000-000000000003',
  'vencida', '2025-02-03', '2025-03-03', 4900000, 19, 931000, 5831000,
  'Anticipo 50% — Branding Tecnovalle', NULL, '22222222-2222-2222-2222-222222222222'),

('i0000001-0000-0000-0000-000000000014', 'FAC-2025-009',
  'p0000001-0000-0000-0000-000000000011', 'c1000001-0000-0000-0000-000000000007',
  'vencida', '2025-03-12', '2025-04-12', 4100000, 19, 779000, 4879000,
  'Anticipo 50% — Landing Page Exportaciones', NULL, '33333333-3333-3333-3333-333333333333'),

-- BORRADOR
('i0000001-0000-0000-0000-000000000015', 'FAC-2025-010',
  'p0000001-0000-0000-0000-000000000008', 'c1000001-0000-0000-0000-000000000005',
  'borrador', '2025-04-15', '2025-05-15', 11666666, 19, 2216666, 13883332,
  'Segundo pago 33% — Portal Pacientes (pendiente de revisión)', NULL, '11111111-1111-1111-1111-111111111111');

-- ============================================================
-- Invoice items para las primeras facturas (ejemplos)
-- ============================================================
INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, position) VALUES
-- FAC-2024-001 (Identidad Horizonte 1er pago)
('i0000001-0000-0000-0000-000000000001', 'Estrategia de marca y research',        1, 800000,  0),
('i0000001-0000-0000-0000-000000000001', 'Diseño de logotipo (3 propuestas)',      1, 1500000, 1),
('i0000001-0000-0000-0000-000000000001', 'Paleta de color y tipografía',           1, 600000,  2),
('i0000001-0000-0000-0000-000000000001', 'Papelería corporativa (tarjeta, carta)', 2, 675000,  3),

-- FAC-2025-003 (Sitio Web Horizonte anticipo)
('i0000001-0000-0000-0000-000000000007', 'Arquitectura de información y UX',       1, 1200000, 0),
('i0000001-0000-0000-0000-000000000007', 'Diseño UI — Home, About, Proyectos',     1, 1800000, 1),
('i0000001-0000-0000-0000-000000000007', 'Setup proyecto Next.js + Supabase',      1, 1000000, 2),

-- FAC-2025-005 (Dashboard Andinas anticipo)
('i0000001-0000-0000-0000-000000000009', 'Consultoría y levantamiento de req.',    4, 350000,  0),
('i0000001-0000-0000-0000-000000000009', 'Diseño de base de datos PostgreSQL',     1, 1200000, 1),
('i0000001-0000-0000-0000-000000000009', 'Prototipo interactivo Figma',            1, 2133333, 2),

-- FAC-2025-008 (Portal Santa Rosa anticipo)
('i0000001-0000-0000-0000-000000000012', 'Análisis y arquitectura del sistema',    1, 2500000, 0),
('i0000001-0000-0000-0000-000000000012', 'Diseño UX/UI portal pacientes',          1, 3500000, 1),
('i0000001-0000-0000-0000-000000000012', 'Desarrollo módulo auth + perfiles',      1, 4166666, 2),
('i0000001-0000-0000-0000-000000000012', 'Gestión de proyecto (mes 1)',             1, 1500000, 3);

-- ============================================================
-- Activity log inicial
-- ============================================================
INSERT INTO activity_log (profile_id, entity_type, entity_id, action, description) VALUES
  ('11111111-1111-1111-1111-111111111111', 'project', 'p0000001-0000-0000-0000-000000000008', 'created',        'Creó el proyecto Portal Pacientes Santa Rosa'),
  ('22222222-2222-2222-2222-222222222222', 'task',    NULL,                                   'status_changed', 'Movió "Diseño UX portal pacientes" a Listo'),
  ('33333333-3333-3333-3333-333333333333', 'task',    NULL,                                   'status_changed', 'Movió "Desarrollo HTML/CSS/JS" a En Revisión'),
  ('11111111-1111-1111-1111-111111111111', 'invoice', 'i0000001-0000-0000-0000-000000000012', 'status_changed', 'Marcó FAC-2025-008 como Pagada'),
  ('44444444-4444-4444-4444-444444444444', 'project', 'p0000001-0000-0000-0000-000000000006', 'updated',        'Actualizó estimado de horas en Dashboard Andinas'),
  ('22222222-2222-2222-2222-222222222222', 'client',  'c1000001-0000-0000-0000-000000000006', 'created',        'Agregó a Moda Urbana SAS como prospecto'),
  ('11111111-1111-1111-1111-111111111111', 'invoice', 'i0000001-0000-0000-0000-000000000013', 'status_changed', 'Factura FAC-2024-005 cambió a Vencida automáticamente'),
  ('33333333-3333-3333-3333-333333333333', 'task',    NULL,                                   'created',        'Creó tarea "Integración formulario y CRM" en AgroExport');
