# 🔄 Spec: Detalle y Actualización de Tickets por Agente

## I. Visión de Negocio

Un Agente debe tener una vista detallada del ticket (incluyendo SLA, campos dinámicos y comentarios) y la capacidad de modificar los atributos operativos (Estado, Prioridad, Asignación).

## II. Decisiones Técnicas

* **Hook de Mutación:** Uso del *hook* **`useTicketUpdater.ts`** para centralizar la lógica de envío de peticiones `PATCH` a la API (`/tickets/:id`). Esto separa la lógica de la UI y gestiona el estado `isUpdating`.
* **Patrón de Optimización:** Uso de componentes *badge* interactivos (`Select` de Shadcn/UI) en el dashboard para optimizar las operaciones de cambio de estado y prioridad (lo que se conoce como "Quick Actions").
* **Comentarios:** Se implementará un componente separado para agregar comentarios, permitiendo diferenciar entre comentarios **Públicos** (visibles para el solicitante) e **Internos** (solo para Agentes/Managers).

## III. Plan de Implementación (Backend)

1.  **DTOs:** Crear `UpdateTicketDto` (que usa `@IsOptional()` y `@IsEnum()` para validar los campos modificables: `currentStatus`, `priority`, `assignedToId`).
2.  **Endpoint:** `PATCH /tickets/:id` -> Recibe el `UpdateTicketDto` y llama a `TicketService.update()`.
3.  **Servicio:** Lógica para actualizar solo los campos proporcionados y, si se añade un comentario, registrarlo en la tabla `Comment`.

## IV. Plan de Implementación (Frontend)

1.  **Página de Detalle:** Crear la ruta dinámica `/dashboard/tickets/[id]`.
2.  **Hook de Fetch:** Implementar `useTicketDetails.ts` para obtener un solo ticket (usando `GET /tickets/:id`).
3.  **Formulario de Comentarios:** Integrar un formulario para enviar comentarios que llama al *hook* de actualización de ticket o a un *hook* específico para comentarios.