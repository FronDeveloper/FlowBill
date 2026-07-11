# 🔧 Integración Logo Oficial FlowBill

**Archivos completos para reemplazar y usar el logo oficial en todo el proyecto.**

---

## 📦 Contenido del ZIP

```
flowbill-logo-integration/
├── next.config.mjs                              ← Configurar next/image
├── src/
│   ├── app/
│   │   ├── page.tsx                             ← Landing con Logo en footer
│   │   └── login/page.tsx                       ← Login con Logo arriba
│   ├── components/
│   │   ├── layout/Sidebar.tsx                   ← Sidebar con Logo arriba
│   │   └── ui/Logo.tsx                          ← Componente Logo reutilizable
```

**Total:** 5 archivos para reemplazar/crear

---

## 🚀 Plan de acción (10 min)

### Paso 1: Descomprimir y reemplazar (5 min)

```bash
cd C:\Users\Asus\flowbill
unzip -o flowbill-logo-integration.zip
```

**Archivos a reemplazar:**
- `next.config.mjs` (raíz del proyecto)
- `src/app/page.tsx`
- `src/app/login/page.tsx`
- `src/components/layout/Sidebar.tsx`
- `src/components/ui/Logo.tsx` (nuevo)

### Paso 2: Verificar que `logo.png` esté en public/ (1 min)

```bash
dir public\logo.png
```

Si no existe, súbelo desde donde lo descargaste.

### Paso 3: Probar en local (2 min)

```bash
npm run dev
```

Abre http://localhost:3000 y verifica:

| Test | Qué esperar |
|------|-------------|
| Landing cargada | Logo azul en footer (no ícono FileText genérico) |
| Click "Probar demo gratis" | Va a /login |
| Login cargado | Logo oficial arriba del formulario |
| Login con admin@flowbill.co / demo2026 | Entra al dashboard |
| Sidebar admin | Logo oficial arriba a la izquierda |

### Paso 4: Commit + push (2 min)

```bash
git add .

git commit -m "feat: integrar logo oficial FlowBill en landing, login y sidebar

- Replace generic FileText icon with official logo.png
- Add reusable Logo and LogoIcon components
- Configure next/image with unoptimized: true for local images
- Update landing footer with official logo
- Update login header with official logo (clickeable to home)
- Update sidebar with official logo (clickeable to dashboard)"

git push origin main
```

---

## 🎯 Qué cambió en cada archivo

### `next.config.mjs`
Agrega `images: { unoptimized: true }` para que `next/image` funcione con archivos locales sin configuración adicional.

### `src/components/ui/Logo.tsx` (NUEVO)
Componente reutilizable con 2 variantes:
- `<Logo />` → Icono + texto "FlowBill"
- `<LogoIcon />` → Solo icono (para espacios pequeños)

### `src/app/page.tsx` (Landing)
- Footer: reemplazado `<FileText>` por `<LogoIcon />`
- Hero mantiene su diseño (no usaba logo)

### `src/app/login/page.tsx`
- Header: reemplazado `<FileText>` por `<Logo href="/" />`
- Logo es clickeable (lleva a landing)
- Eliminado import de `FileText` (ya no se usa en este archivo)

### `src/components/layout/Sidebar.tsx`
- Header: reemplazado `<FileText>` por `<LogoIcon />`
- Logo es clickeable (lleva a /dashboard)
- Mantenidos todos los demás elementos (navegación, usuario, etc.)

---

## ✅ Verificación post-deploy

| Test | URL | Qué esperar |
|------|-----|-------------|
| Landing | `/` | Logo en footer (no ícono genérico) |
| Login | `/login` | Logo oficial arriba, clickeable |
| Dashboard | `/dashboard` | Logo en sidebar, clickeable |
| Favicon | pestaña navegador | Icono azul visible |
| Console | F12 | Sin error 404 de favicon.ico |

---

## 🚨 Troubleshooting

### Error: "Module not found: '@/components/ui/Logo'"

**Causa:** El archivo `Logo.tsx` no se creó correctamente.

**Solución:** Verifica que existe `src/components/ui/Logo.tsx` con el contenido del ZIP.

### Error: "Image with src '/logo.png' must use width and height"

**Causa:** `next/image` requiere configuración.

**Solución:** Verifica que `next.config.mjs` tenga `images: { unoptimized: true }`.

### El logo no aparece (imagen rota)

**Causa:** `logo.png` no está en `public/`.

**Solución:**
```bash
dir public\logo.png
```
Si no existe, súbelo manualmente.

### El logo se ve grande o desproporcionado

**Causa:** El `logo.png` que generaste tiene formato rectangular.

**Solución:** El componente `<LogoIcon>` usa `width` y `height` iguales (cuadrado). Si tu logo es rectangular, deberás:
- Recortarlo a cuadrado en Canva
- O ajustar las proporciones en el componente

---

## 💡 Próximos pasos

Después de completar este fix:

1. **og-image.png** → Crea imagen 1200×630 con tu logo para preview social
2. **Google Search Console** → Registra tu sitio para SEO
3. **Post LinkedIn Semana 1** → Empieza a generar tráfico

---

¡Tu branding oficial está completamente integrado! 🎉
