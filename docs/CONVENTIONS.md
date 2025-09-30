# 📜 Convenciones de Código y Nombres

Este documento establece las convenciones utilizadas en el monorepositorio (NestJS Backend y Next.js Frontend).

## I. Idioma

* **Código:** Todo el código (variables, funciones, clases, archivos) debe estar en **inglés**.
* **UI:** Los textos visibles para el usuario pueden estar en **español** ("Tickets", "Nuevo Ticket", "Prioridad").

## II. Nomenclatura

| Elemento | Convención | Ejemplo |
| :--- | :--- | :--- |
| **Clases/Componentes/Tipos** | PascalCase | `TicketService`, `TicketDashboard`, `TicketListResponse` |
| **Funciones/Variables/Archivos** | camelCase | `updateTicket`, `ticketUpdater`, `useTickets.ts` |
| **Interfaces/DTOs** | PascalCase (Terminado en la función) | `CreateTicketDto`, `TicketListResult` |
| **Hooks de React** | camelCase (Prefijo `use`) | `useTickets`, `useTicketUpdater` |
| **Constantes Globales** | SCREAMING_SNAKE_CASE | `API_BASE_URL`, `TICKET_STATUS_MAP` |

## III. Estructura de Archivos

* **Frontend (Next.js):**
    * `app/`: Rutas y páginas.
    * `components/`: Componentes reutilizables.
    * `hooks/`: Lógica de datos y mutación (`useTickets`, `useTicketUpdater`).
    * `lib/`: Utilidades.
* **Backend (NestJS):**
    * `src/ticket/`: Módulo de tickets (controller, service, module).
    * `src/entities/`: Entidades de TypeORM.
    * `src/database/seeders/`: Scripts de inicialización de datos.

## IV. Convenciones Específicas

* **TypeORM:** Utilizar la arquitectura de TypeORM (`@Entity`, `@Column`) para definir el esquema. Usar el patrón Repository.
* **NestJS:** Seguir el patrón de Módulos, Controladores y Servicios. La lógica de negocio pesada debe residir en los **Servicios**.
* **React:** Priorizar la creación de *Custom Hooks* para encapsular la lógica de *fetching* y mutación, manteniendo los componentes limpios y enfocados en la UI.