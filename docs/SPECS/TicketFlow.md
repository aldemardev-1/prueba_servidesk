# 🚦 Spec: Flujo de Vida, Permisos y Auditoría (F2)

## I. Negocio: Ciclo de Vida del Ticket

### 1. Definición de Estados

| Estado (EN) | Estado (ES) | Descripción |
| :--- | :--- | :--- |
| **NEW** | Nuevo | Ticket recién creado, sin asignar. |
| **ASSIGNED** | Asignado | Ticket tomado por un Agent (Agente), pendiente de trabajo. |
| **IN_PROGRESS** | En Progreso | El Agent está trabajando activamente en la solución. |
| **PENDING** | Pendiente | Se requiere información adicional del Requester. El SLA está pausado. |
| **RESOLVED** | Resuelto | El Agent ha aplicado una solución. |
| **CLOSED** | Cerrado | El Requester confirmó la solución, o el Manager cerró el ticket automáticamente después de X días. |
| **CANCELLED** | Cancelado | Ticket inválido o duplicado (solo por Agente/Manager). |

### 2. Transiciones y Reglas por Rol

| Transición | Roles Permitidos | Criterios de Negocio |
| :--- | :--- | :--- |
| NEW -> ASSIGNED | Agent, Manager | Debe asignarse a un `Agent`. |
| ASSIGNED -> IN\_PROGRESS | Agent (Asignado), Manager | Indica trabajo activo. |
| IN\_PROGRESS -> PENDING | Agent (Asignado), Manager | Requiere comentario público (`PUBLIC`) solicitando información adicional al Requester. **Pausa el SLA.** |
| PENDING -> IN\_PROGRESS | Agent (Asignado), Manager | Se recibió la información necesaria del Requester. **Reanuda el SLA.** |
| IN\_PROGRESS -> RESOLVED | Agent (Asignado), Manager | Solución aplicada. Requiere comentario público (`PUBLIC`) con la descripción de la solución. |
| RESOLVED -> CLOSED | Manager, Requester | El Requester confirma, o cierre automático (cron). |
| NEW/ANY -> CANCELLED | Manager | Requiere comentario interno (`INTERNAL`) justificando la cancelación. |

## II. Técnico: Auditoría y Concurrencia

### 1. Implementación de Auditoría (F2)

* **Modelo de Datos:** Cada acción crítica (cambio de estado, asignación, adición de comentario) debe registrarse en la tabla **`COMMENT`** o en una tabla separada **`AuditLog`**.
    * **Comentarios:** Usaremos la tabla `COMMENT` para registrar interacciones directas (Público/Interno).
    * **Cambios de Estado/Asignación:** Se gestionarán con un *hook* o *trigger* en el `TicketService` que inserta un registro de auditoría (`INTERNAL` comment) automáticamente (Ej: *[SYSTEM]: Status changed from NEW to ASSIGNED by John Doe.*).
* **Contrato de API:** La ruta `GET /tickets/:id` debe devolver el array `comments` ordenado por fecha de creación.

### 2. Manejo de Concurrencia Básico (F2)

* **Estrategia:** Se utilizará un control de versiones optimista a nivel de base de datos (`@Version` en TypeORM).
* **Implementación:**
    1.  Añadir una columna `@Version` (`version: number`) a la entidad `Ticket`.
    2.  Cuando el frontend o el backend llaman a `PATCH /tickets/:id`, deben incluir el número de versión (`version`) actual del ticket.
    3.  TypeORM falla (`OptimisticLockError`) si el número de versión en la base de datos es diferente al enviado.
    4.  El *hook* **`useTicketUpdater.ts`** en el frontend capturará este error y mostrará un mensaje al usuario para que recargue el ticket y reintente la acción.