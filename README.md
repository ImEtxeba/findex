# Findex

> Plataforma para asesorías que centraliza y monitoriza subvenciones activas en el País Vasco.

**Dominio:** [findex.app](https://findex.app)

---

## Tech Stack

| Tecnología | Uso |
|---|---|
| **Next.js 14** | Framework (App Router) |
| **TypeScript** | Tipado estático |
| **TailwindCSS** | Estilos |
| **Supabase** | Base de datos (PostgreSQL) |
| **Zod** | Validación cliente y servidor |
| **Vercel** | Despliegue |

---

## Getting Started

### Requisitos previos

- Node.js 18+
- npm, yarn o pnpm
- Cuenta en [Supabase](https://supabase.com)

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/findex.git
cd findex
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Supabase

#### Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea un nuevo proyecto
2. Espera a que se aprovisione la base de datos

#### Crear la tabla `leads`

En el panel de Supabase, ve a **SQL Editor** y ejecuta el siguiente script:

```sql
-- Tabla de leads (acceso anticipado)
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  clients_count INTEGER NOT NULL,
  message TEXT
);

-- Habilitar Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Política: solo service_role puede insertar (desde el backend)
CREATE POLICY "Service role can insert leads" ON leads
  FOR INSERT
  TO service_role
  WITH CHECK (true);

-- Política: solo service_role puede leer
CREATE POLICY "Service role can read leads" ON leads
  FOR SELECT
  TO service_role
  USING (true);
```

#### Obtener las variables de entorno

1. Ve a tu proyecto en Supabase → **Settings** → **API**
2. Copia los siguientes valores:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### 4. Variables de entorno

Copia el archivo de ejemplo y rellena los valores:

```bash
cp .env.local.example .env.local
```

Edita `.env.local` con tus valores de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key-aqui
```

> **IMPORTANTE:** La variable `SUPABASE_SERVICE_ROLE_KEY` **nunca** se expone al cliente.
> Solo se utiliza en el Route Handler del servidor (`/api/leads`).
> Las variables sin prefijo `NEXT_PUBLIC_` no son accesibles desde el navegador.

### 5. Arrancar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Arquitectura

### Seguridad del formulario

El formulario de "Solicitar acceso anticipado" sigue un flujo seguro:

1. **Cliente**: Validación con Zod (feedback inmediato al usuario)
2. **Servidor**: Route Handler (`POST /api/leads`) re-valida con el mismo schema Zod
3. **Base de datos**: Insert via `supabaseAdmin` (service role key, solo disponible en servidor)
4. **RLS**: Row Level Security habilitado — solo `service_role` puede leer/escribir

La `SUPABASE_SERVICE_ROLE_KEY` nunca llega al bundle del cliente.

### Estructura del proyecto

```
src/
├── app/
│   ├── api/leads/route.ts      # Route Handler para crear leads
│   ├── globals.css              # Estilos globales + TailwindCSS
│   ├── layout.tsx               # Layout raíz con metadata SEO + OpenGraph
│   └── page.tsx                 # Landing page (composición de secciones)
├── components/
│   ├── forms/
│   │   └── EarlyAccessForm.tsx  # Formulario con validación y estados
│   ├── landing/
│   │   ├── Navbar.tsx           # Navegación fija con scroll effect
│   │   ├── Hero.tsx             # Hero principal
│   │   ├── ProblemSection.tsx   # Sección "El problema"
│   │   ├── SolutionSection.tsx  # Sección "La solución"
│   │   ├── HowItWorks.tsx      # Sección "Cómo funciona" (3 pasos)
│   │   ├── FeaturesSection.tsx  # Sección "Qué incluye" (MVP)
│   │   ├── ForWhomSection.tsx   # Sección "Para quién es"
│   │   ├── FAQSection.tsx       # Preguntas frecuentes (accordion)
│   │   ├── CTASection.tsx       # Call to action final
│   │   ├── Footer.tsx           # Footer con aviso legal
│   │   └── EarlyAccessModal.tsx # Modal del formulario
│   ├── providers/
│   │   └── ModalProvider.tsx    # Context provider para el modal
│   └── ui/
│       └── Modal.tsx            # Componente modal reutilizable
├── lib/
│   ├── supabase.ts              # Cliente Supabase (server-side only)
│   └── validations.ts           # Schemas Zod
└── types/
    └── index.ts                 # Interfaces TypeScript
```

---

## Despliegue en Vercel

### 1. Subir a GitHub

```bash
git init
git add .
git commit -m "Initial commit: Findex landing page"
git remote add origin https://github.com/tu-usuario/findex.git
git push -u origin main
```

### 2. Importar en Vercel

1. Ve a [vercel.com](https://vercel.com) e importa el repositorio
2. Vercel detectará automáticamente que es un proyecto Next.js

### 3. Configurar variables de entorno en Vercel

En la configuración del proyecto en Vercel, añade:

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://tu-proyecto.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Tu anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Tu service role key |

### 4. Desplegar

Vercel desplegará automáticamente con cada push a `main`.

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo en `localhost:3000` |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | Ejecutar ESLint |

---

## Licencia

Proyecto privado. Todos los derechos reservados.
