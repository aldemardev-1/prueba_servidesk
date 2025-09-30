




# 🛠️ Service Desk Pro - Monorepo

Este proyecto es una aplicación de Mesa de Servicio construida con un **Monorepositorio PNPM** que separa el frontend (Next.js) del backend (NestJS).

## Estructura del Proyecto

* `apps/backend/`: Backend (NestJS, TypeORM, PostgreSQL).
* `apps/frontend/`: Frontend (Next.js 14, React, Tailwind CSS, Shadcn/UI).
* `docs/`: Documentación del proyecto, especificaciones y diagramas.

## 🚀 Cómo Ejecutar Localmente

### Requisitos

1.  Node.js (v18 o superior)
2.  PNPM (Recomendado para monorepos)
3.  PostgreSQL (Local o Contenedor Docker)

### 1. Instalación de Dependencias

Clona el repositorio e instala las dependencias en la raíz:
```bash
git clone [TU_REPO_URL]
pnpm install
````


Crea los siguientes archivos en sus respectivas rutas.

#### `apps/backend/.env` (Ejemplo)

```env
# Conexión a la Base de Datos
DATABASE_URL="postgresql://user:password@localhost:5432/servicedesk_db"
# Puerto del Backend
PORT=9000
# JWT Secreto (para futuros módulos de autenticación)
JWT_SECRET="supersecreto"
```

#### `apps/frontend/.env.local` (Ejemplo)

```env
# URL base de tu API de NestJS
NEXT_PUBLIC_API_BASE_URL="http://localhost:9000"
```

### 3\. Ejecución y Seeding de Datos

**a) Levantar el Backend (NestJS)**

Esto iniciará el servidor y ejecutará las migraciones/sincronización de TypeORM, incluyendo el script de *seeding* (que crea usuarios, categorías y tickets de prueba).

```bash
pnpm run dev:backend
pnpm run start:dev --filter backend
