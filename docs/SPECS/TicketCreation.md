# 📝 Spec: Creación de Tickets (Frontend y Backend)

## I. Visión de Negocio

El objetivo principal de esta funcionalidad es proporcionar una interfaz simple e intuitiva para que un **Solicitante (REQUESTER)** pueda reportar problemas (Bugs) o solicitar nuevas funcionalidades (Features). La selección de la categoría es crucial, ya que determina el SLA y los campos dinámicos requeridos.

## II. Decisiones Técnicas

* **Frontend:** Next.js (Client Component), React Hook Form para gestión de estado del formulario y **Zod** para la validación de esquemas.
* **Backend:** NestJS, validación con **`class-validator`** en el DTO (Data Transfer Object) y TypeORM.
* **Campos Dinámicos:** La categoría de ticket (`Category` Entity) define un *array* de campos (`DynamicField` Entity). El formulario en el frontend debe consumir estos datos y renderizar condicionalmente los `Input`, `Select` o `Textarea` correspondientes. El backend almacena estos datos en un campo `jsonb` de la entidad `Ticket`.

## III. Plan de Implementación (Backend)

1.  **DTOs:** Crear `CreateTicketDto` (que incluye `categoryId` y el *payload* de campos dinámicos).
2.  **Entidad `Ticket`:** Asegurar el uso de un *hook* de TypeORM (`@BeforeInsert` o `Subscriber`) para **calcular automáticamente `firstResponseTargetAt` y `resolutionTargetAt`** basándose en el `SLA_POLICY` de la `CATEGORY` seleccionada.
3.  **Endpoint:** `POST /tickets` -> Llama a `TicketService.create()`.
4.  **Servicio:** Lógica para buscar el SLA basado en la categoría y asignar las fechas de cumplimiento antes de guardar el ticket.

## IV. Plan de Implementación (Frontend)

1.  **Hook de Datos:** Crear `useCategories.ts` para obtener la lista de categorías y sus campos dinámicos.
2.  **Componente `TicketForm.tsx`:** Componente principal marcado como `'use client';` (debido al uso de `useState`/hooks de formulario).
3.  **Lógica Condicional:** Al seleccionar una categoría, el componente mapea los `dynamicFields` de esa categoría y renderiza los inputs de formulario necesarios.
4.  **Envío de Formulario:** Usar `axios` o un *hook* de mutación para enviar el `CreateTicketDto` al backend.