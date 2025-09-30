# 📊 Spec: Dashboard de Agente (Monitoreo y Operaciones)

## I. Visión de Negocio

El Dashboard es el centro de operaciones para los Agentes y Managers. Debe permitirles visualizar, filtrar y realizar acciones rápidas sobre los tickets asignados o nuevos.

## II. Decisiones Técnicas

* **Componentes:** El `TicketDashboard.tsx` es un **Client Component** (`'use client';`) porque usa el *hook* `useTickets` [referencia al error resuelto: image_551686.png].
* **Visualización:** Uso de **TanStack Table** para manejar la estructura de la tabla, ordenamiento y futuras paginaciones.
* **Recuperación de Datos:** Uso del *hook* **`useTickets.ts`** para gestionar el estado de carga (`isLoading`), errores y datos. Este *hook* es crucial para tipar la respuesta de la API como `{ tickets: Ticket[], total: number }` [referencia al error resuelto: image_62582e.png].
* **Interactividad:** Las columnas **Estado** y **Prioridad** se implementan con componentes interactivos (`TicketStatusBadge.tsx` y `TicketPriorityBadge.tsx`) que utilizan el *hook* **`useTicketUpdater.ts`** para enviar parches (PATCH) a la API sin salir del dashboard.

## III. Plan de Implementación (Backend)

1.  **Endpoint:** `GET /tickets` -> Implementación de `TicketService.findAll()` para devolver `{ tickets: Ticket[], total: number }` (resolución de `tickets.map is not a function`).
2.  **Filtros:** El DTO `TicketQueryDto` en el backend maneja los filtros opcionales (`status`, `priority`, `assignedToId`). La lógica de `TicketService.findAll` debe construir el objeto `where` de TypeORM de forma opcional (sin filtros = devuelve todos los tickets).

## IV. Plan de Implementación (Frontend)

1.  **Implementación del `refetch`:** La función `refetchTickets` del `useTickets.ts` se pasa a la `DataTable` a través del objeto `meta`.
2.  **Delegación de Actualización:** Los componentes `TicketStatusBadge` y `TicketPriorityBadge` llaman a `updateTicket()` y luego a `refetchTickets()` (recibido del `meta` de la tabla) para actualizar la fila afectada o toda la tabla.